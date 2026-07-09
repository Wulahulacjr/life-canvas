import { results } from '../data/results.js'

/**
 * 统计答案中出现最多的类型
 * @param {string[]} answers - 用户选择的类型数组
 * @returns {object} 结果对象
 */
export function calculateResult(answers) {
  if (!answers || answers.length === 0) return null

  const counts = {}
  for (const type of answers) {
    counts[type] = (counts[type] || 0) + 1
  }

  let maxType = answers[0]
  let maxCount = 0
  for (const [type, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count
      maxType = type
    }
  }

  return results[maxType] || null
}

/**
 * 获取各类型得分分布
 */
export function getScoreDistribution(answers) {
  const counts = { ORDER: 0, SOCIAL: 0, RELAX: 0, EXPLORE: 0 }
  for (const type of answers) {
    if (counts[type] !== undefined) counts[type]++
  }
  return counts
}
