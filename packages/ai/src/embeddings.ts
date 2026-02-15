/**
 * 社交星云 - 向量嵌入服务
 * 
 * 将文本、情绪等转换为高维向量
 */

import type { FieldCoordinates, EmotionComplex } from '@social-nebula/core';

/**
 * 文本嵌入接口
 */
export interface EmbeddingService {
  embedText(text: string): Promise<number[]>;
  embedEmotion(emotion: EmotionComplex): Promise<number[]>;
  embedField(field: FieldCoordinates): Promise<number[]>;
  calculateSimilarity(a: number[], b: number[]): number;
}

/**
 * OpenAI 嵌入服务
 */
export class OpenAIEmbeddingService implements EmbeddingService {
  private apiKey: string;
  private model: string;

  constructor(apiKey: string, model: string = 'text-embedding-ada-002') {
    this.apiKey = apiKey;
    this.model = model;
  }

  async embedText(text: string): Promise<number[]> {
    const response = await fetch('https://api.openai.com/v1/embeddings', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        input: text,
        model: this.model,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data[0].embedding;
  }

  async embedEmotion(emotion: EmotionComplex): Promise<number[]> {
    // 情绪到向量的自定义映射
    const emotionVectors: Record<string, number[]> = {
      'joy': [1, 0, 0, 0, 0, 0, 0, 0],
      'sadness': [0, 1, 0, 0, 0, 0, 0, 0],
      'anger': [0, 0, 1, 0, 0, 0, 0, 0],
      'fear': [0, 0, 0, 1, 0, 0, 0, 0],
      'surprise': [0, 0, 0, 0, 1, 0, 0, 0],
      'disgust': [0, 0, 0, 0, 0, 1, 0, 0],
      'neutral': [0, 0, 0, 0, 0, 0, 1, 0],
      'anxiety': [0, 0, 0, 0, 0, 0, 0, 1],
      'excitement': [1, 0, 0, 0, 0, 0, 0, 1],
      'resonance': [1, 1, 0, 0, 0, 0, 0, 0],
    };

    const baseVector = emotionVectors[emotion.primary] || emotionVectors['neutral'];
    
    // 应用强度和纯度
    return baseVector.map(v => v * emotion.intensity * emotion.purity);
  }

  async embedField(field: FieldCoordinates): Promise<number[]> {
    // 场域坐标转向量
    return [
      field.intimacy,
      field.professional,
      field.interest,
      field.geographic,
      field.temporal,
      field.emotionalResonance,
      field.depth,
    ];
  }

  calculateSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) {
      throw new Error('Vectors must have same dimension');
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    if (normA === 0 || normB === 0) return 0;

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }
}

/**
 * 本地 TensorFlow.js 嵌入服务
 */
export class LocalEmbeddingService implements EmbeddingService {
  private model: any;

  async loadModel() {
    if (!this.model) {
      const use = await import('@tensorflow-models/universal-sentence-encoder');
      this.model = await use.load();
    }
  }

  async embedText(text: string): Promise<number[]> {
    await this.loadModel();
    const embeddings = await this.model.embed([text]);
    const data = await embeddings.data();
    return Array.from(data);
  }

  async embedEmotion(emotion: EmotionComplex): Promise<number[]> {
    // 简化实现
    const emotionStr = `${emotion.primary} intensity:${emotion.intensity} purity:${emotion.purity}`;
    return this.embedText(emotionStr);
  }

  async embedField(field: FieldCoordinates): Promise<number[]> {
    return [
      field.intimacy,
      field.professional,
      field.interest,
      field.geographic,
      field.temporal,
      field.emotionalResonance,
      field.depth,
    ];
  }

  calculateSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) return 0;

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
      dotProduct += a[i] * b[i];
      normA += a[i] * a[i];
      normB += b[i] * b[i];
    }

    if (normA === 0 || normB === 0) return 0;

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }
}

/**
 * 混合嵌入服务 (本地 + API)
 */
export class HybridEmbeddingService implements EmbeddingService {
  private local: LocalEmbeddingService;
  private openai?: OpenAIEmbeddingService;
  private useOpenAI: boolean;

  constructor(apiKey?: string) {
    this.local = new LocalEmbeddingService();
    this.useOpenAI = !!apiKey;
    if (apiKey) {
      this.openai = new OpenAIEmbeddingService(apiKey);
    }
  }

  async embedText(text: string): Promise<number[]> {
    if (this.useOpenAI && this.openai) {
      try {
        return await this.openai.embedText(text);
      } catch (error) {
        console.warn('OpenAI embedding failed, falling back to local:', error);
      }
    }
    return this.local.embedText(text);
  }

  async embedEmotion(emotion: EmotionComplex): Promise<number[]> {
    if (this.useOpenAI && this.openai) {
      try {
        return await this.openai.embedEmotion(emotion);
      } catch (error) {
        console.warn('OpenAI emotion embedding failed, falling back to local:', error);
      }
    }
    return this.local.embedEmotion(emotion);
  }

  async embedField(field: FieldCoordinates): Promise<number[]> {
    return this.local.embedField(field);
  }

  calculateSimilarity(a: number[], b: number[]): number {
    return this.local.calculateSimilarity(a, b);
  }
}
