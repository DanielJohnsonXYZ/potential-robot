import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { diaryText } = await request.json();

    if (!diaryText || typeof diaryText !== 'string') {
      return NextResponse.json(
        { error: 'Invalid diary text' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `You are a thoughtful diary analyst. Analyze the following diary text and provide comprehensive insights.

If this contains MULTIPLE diary entries across different dates/times:
- Identify patterns and trends across time
- Note how emotions, thoughts, or situations evolve
- Highlight recurring themes, people, or concerns
- Observe personal growth or changes in perspective
- Point out any cycles or patterns in mood or behavior

If this is a SINGLE entry:
- Emotional patterns and mood
- Key themes and concerns
- Personal growth opportunities
- Patterns in thinking or behavior
- Constructive reflections

Provide your analysis in a warm, supportive tone. Be specific and reference concrete examples from the entries when possible.

Diary Text:
${diaryText}`,
        },
      ],
    });

    const insights = message.content[0].type === 'text'
      ? message.content[0].text
      : 'Unable to generate insights';

    return NextResponse.json({ insights });
  } catch (error) {
    console.error('Error analyzing diary:', error);
    return NextResponse.json(
      { error: 'Failed to analyze diary entry' },
      { status: 500 }
    );
  }
}
