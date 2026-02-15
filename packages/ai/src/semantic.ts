/**
 * 社交星云 - 语义分析服务
 * 
 * 语义聚类、关键词提取等
 */

/**
 * 关键词提取
 */
export function extractKeywords(text: string, maxKeywords: number = 5): string[] {
  // 简化实现 - 实际应使用 NLP 模型
  // 这里使用简单的频率统计
  
  const stopWords = new Set([
    '的', '了', '在', '是', '我', '有', '和', '就', '不', '人', '都', '一', '一个', '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看', '好', '自己', '这',
  ]);

  // 分词 (简化版)
  const words = text.match(/[\u4e00-\u9fa5]{2,}|[a-zA-Z]+/g) || [];
  
  // 统计频率
  const frequency: Record<string, number> = {};
  for (const word of words) {
    if (!stopWords.has(word) && word.length >= 2) {
      frequency[word] = (frequency[word] || 0) + 1;
    }
  }

  // 排序并返回前N个
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxKeywords)
    .map(([word]) => word);
}

/**
 * 语义相似度计算 (简化版)
 */
export function calculateSemanticSimilarity(text1: string, text2: string): number {
  const keywords1 = new Set(extractKeywords(text1, 10));
  const keywords2 = new Set(extractKeywords(text2, 10));
  
  const intersection = new Set([...keywords1].filter(x => keywords2.has(x)));
  const union = new Set([...keywords1, ...keywords2]);
  
  if (union.size === 0) return 0;
  
  return intersection.size / union.size;
}

/**
 * 语义聚类
 */
export interface Cluster {
  id: string;
  center: string;
  items: string[];
  keywords: string[];
}

export function clusterTexts(texts: string[], threshold: number = 0.5): Cluster[] {
  const clusters: Cluster[] = [];
  
  for (const text of texts) {
    let added = false;
    
    // 尝试加入现有聚类
    for (const cluster of clusters) {
      const similarity = calculateSemanticSimilarity(text, cluster.center);
      if (similarity >= threshold) {
        cluster.items.push(text);
        added = true;
        break;
      }
    }
    
    // 创建新聚类
    if (!added) {
      clusters.push({
        id: `cluster-${clusters.length}`,
        center: text,
        items: [text],
        keywords: extractKeywords(text),
      });
    }
  }
  
  // 更新聚类关键词
  for (const cluster of clusters) {
    const allText = cluster.items.join(' ');
    cluster.keywords = extractKeywords(allText, 5);
  }
  
  return clusters;
}

/**
 * 主题建模 (简化版 LDA)
 */
export interface Topic {
  id: number;
  words: { word: string; weight: number }[];
}

export function extractTopics(texts: string[], numTopics: number = 3): Topic[] {
  // 简化实现
  const allKeywords = texts.flatMap(text => extractKeywords(text, 10));
  const keywordFreq: Record<string, number> = {};
  
  for (const keyword of allKeywords) {
    keywordFreq[keyword] = (keywordFreq[keyword] || 0) + 1;
  }
  
  const sortedKeywords = Object.entries(keywordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, numTopics * 5);
  
  const topics: Topic[] = [];
  const wordsPerTopic = Math.ceil(sortedKeywords.length / numTopics);
  
  for (let i = 0; i < numTopics; i++) {
    const topicWords = sortedKeywords
      .slice(i * wordsPerTopic, (i + 1) * wordsPerTopic)
      .map(([word, freq]) => ({
        word,
        weight: freq / texts.length,
      }));
    
    topics.push({
      id: i,
      words: topicWords,
    });
  }
  
  return topics;
}

/**
 * 语境理解
 */
export interface ContextUnderstanding {
  topics: string[];
  sentiment: 'positive' | 'negative' | 'neutral';
  urgency: 'high' | 'medium' | 'low';
  relationships: string[];
}

export function understandContext(text: string): ContextUnderstanding {
  const topics = extractTopics([text], 2).flatMap(t => t.words.map(w => w.word));
  
  // 简单情感判断
  const positiveWords = ['好', '棒', '喜欢', '开心', '优秀', '成功'];
  const negativeWords = ['差', '坏', '讨厌', '难过', '失败', '担心'];
  
  let sentiment: 'positive' | 'negative' | 'neutral' = 'neutral';
  const posCount = positiveWords.filter(w => text.includes(w)).length;
  const negCount = negativeWords.filter(w => text.includes(w)).length;
  
  if (posCount > negCount) sentiment = 'positive';
  else if (negCount > posCount) sentiment = 'negative';
  
  // 紧急度判断
  let urgency: 'high' | 'medium' | 'low' = 'low';
  const urgencyWords = ['紧急', '马上', '立即', '快', ' urgent'];
  if (urgencyWords.some(w => text.includes(w))) urgency = 'high';
  else if (text.includes('明天') || text.includes('后天')) urgency = 'medium';
  
  return {
    topics,
    sentiment,
    urgency,
    relationships: [], // 需要关系图谱数据
  };
}
