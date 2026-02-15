/**
 * 社交星云 - 情绪分析服务
 * 
 * 分析文本情绪，生成 EmotionComplex
 */

import type { EmotionComplex } from '@social-nebula/core';
import { BaseEmotion } from '@social-nebula/core';

/**
 * 情绪分析结果
 */
export interface SentimentResult {
  emotion: EmotionComplex;
  confidence: number;
}

/**
 * 情绪分析服务
 */
export class SentimentAnalyzer {
  /**
   * 分析文本情绪
   * 简化版实现，实际应使用 NLP 模型
   */
  async analyze(text: string): Promise<SentimentResult> {
    // 关键词映射
    const emotionKeywords: Record<string, BaseEmotion> = {
      // 喜悦
      '开心': BaseEmotion.Joy,
      '高兴': BaseEmotion.Joy,
      '快乐': BaseEmotion.Joy,
      '棒': BaseEmotion.Joy,
      '好': BaseEmotion.Joy,
      '喜欢': BaseEmotion.Joy,
      '爱': BaseEmotion.Joy,
      
      // 兴奋
      '兴奋': BaseEmotion.Excitement,
      '激动': BaseEmotion.Excitement,
      '期待': BaseEmotion.Excitement,
      '迫不及待': BaseEmotion.Excitement,
      
      // 焦虑
      '焦虑': BaseEmotion.Anxiety,
      '担心': BaseEmotion.Anxiety,
      '紧张': BaseEmotion.Anxiety,
      '压力': BaseEmotion.Anxiety,
      '害怕': BaseEmotion.Anxiety,
      '不确定': BaseEmotion.Anxiety,
      
      // 悲伤
      '难过': BaseEmotion.Sadness,
      '伤心': BaseEmotion.Sadness,
      '失落': BaseEmotion.Sadness,
      '痛苦': BaseEmotion.Sadness,
      
      // 愤怒
      '生气': BaseEmotion.Anger,
      '愤怒': BaseEmotion.Anger,
      '讨厌': BaseEmotion.Anger,
      '烦': BaseEmotion.Anger,
      
      // 共鸣
      '理解': BaseEmotion.Resonance,
      '同感': BaseEmotion.Resonance,
      '共鸣': BaseEmotion.Resonance,
      '认同': BaseEmotion.Resonance,
    };

    // 统计情绪关键词
    const emotionScores: Record<string, number> = {};
    let totalScore = 0;

    for (const [keyword, emotion] of Object.entries(emotionKeywords)) {
      if (text.includes(keyword)) {
        emotionScores[emotion] = (emotionScores[emotion] || 0) + 1;
        totalScore++;
      }
    }

    // 确定主导情绪
    let primaryEmotion = BaseEmotion.Neutral;
    let maxScore = 0;

    for (const [emotion, score] of Object.entries(emotionScores)) {
      if (score > maxScore) {
        maxScore = score;
        primaryEmotion = emotion as BaseEmotion;
      }
    }

    // 计算强度和纯度
    const intensity = Math.min(1, totalScore / 3 + 0.3);
    const purity = totalScore > 1 ? 0.8 : 0.9;

    // 计算次要情绪
    const secondary = Object.entries(emotionScores)
      .filter(([emotion, score]) => emotion !== primaryEmotion && score > 0)
      .map(([emotion, score]) => ({
        emotion: emotion as BaseEmotion,
        weight: score / totalScore,
      }));

    const emotion: EmotionComplex = {
      primary: primaryEmotion,
      intensity,
      purity,
      secondary: secondary.length > 0 ? secondary : undefined,
    };

    return {
      emotion,
      confidence: Math.min(1, totalScore / 2),
    };
  }

  /**
   * 批量分析
   */
  async analyzeBatch(texts: string[]): Promise<SentimentResult[]> {
    return Promise.all(texts.map(text => this.analyze(text)));
  }
}

/**
 * 使用外部 API 的情绪分析
 */
export class APISentimentAnalyzer extends SentimentAnalyzer {
  private apiKey: string;
  private apiUrl: string;

  constructor(apiKey: string, apiUrl: string = 'https://api.openai.com/v1/chat/completions') {
    super();
    this.apiKey = apiKey;
    this.apiUrl = apiUrl;
  }

  async analyze(text: string): Promise<SentimentResult> {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `分析以下文本的情绪，返回JSON格式：
{
  "primary": "joy|sadness|anger|fear|surprise|disgust|neutral|anxiety|excitement|resonance",
  "intensity": 0.0-1.0,
  "purity": 0.0-1.0,
  "secondary": [{"emotion": "...", "weight": 0.0-1.0}]
}`,
            },
            {
              role: 'user',
              content: text,
            },
          ],
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      const result = JSON.parse(content);

      return {
        emotion: result as EmotionComplex,
        confidence: 0.9,
      };
    } catch (error) {
      console.warn('API sentiment analysis failed, falling back to local:', error);
      return super.analyze(text);
    }
  }
}
