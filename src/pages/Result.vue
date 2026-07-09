<template>
  <div class="page result-page">
    <div class="card result-card">
      <!-- 结果头部 -->
      <div class="result-emoji">{{ result.emoji }}</div>
      <h1 class="result-type">{{ result.title }}</h1>
      <p class="result-desc">{{ result.desc }}</p>

      <!-- 特质标签 -->
      <div class="traits">
        <span v-for="trait in result.traits" :key="trait" class="trait-tag">
          {{ trait }}
        </span>
      </div>

      <!-- 小提示 -->
      <div class="result-tip">
        💡 {{ result.tip }}
      </div>

      <!-- 得分分布 -->
      <div class="score-section">
        <p class="score-title">你的风格分布</p>
        <div class="score-bars">
          <div
            v-for="item in scoreList"
            :key="item.type"
            class="score-bar-row"
          >
            <span class="score-label">{{ typeLabels[item.type] }}</span>
            <div class="score-bar-track">
              <div
                class="score-bar-fill"
                :class="{ active: item.type === result.type }"
                :style="{ width: (item.count / maxCount) * 100 + '%' }"
              ></div>
            </div>
            <span class="score-count">{{ item.count }}</span>
          </div>
        </div>
      </div>

      <!-- 按钮 -->
      <button class="btn-restart" @click="$emit('restart')">
        再测一次
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getScoreDistribution } from '../utils/score.js'

const props = defineProps({
  result: { type: Object, required: true },
  answers: { type: Array, required: true },
})

defineEmits(['restart'])

const typeLabels = {
  ORDER: '🌿 秩序',
  SOCIAL: '🎉 社交',
  RELAX: '☁️ 松弛',
  EXPLORE: '🗺️ 探索',
}

const scoreList = computed(() => {
  const dist = getScoreDistribution(props.answers)
  return Object.entries(dist).map(([type, count]) => ({ type, count }))
})

const maxCount = computed(() => {
  return Math.max(...scoreList.value.map(s => s.count), 1)
})
</script>

<style scoped>
.result-page {
  width: 100%;
  max-width: 420px;
}

.result-card {
  padding: 40px 28px;
  text-align: center;
}

.result-emoji {
  font-size: 72px;
  margin-bottom: 12px;
  animation: popIn 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}

@keyframes popIn {
  0% { transform: scale(0); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.result-type {
  font-size: 28px;
  font-weight: 700;
  color: #5b4a3a;
  margin-bottom: 12px;
}

.result-desc {
  font-size: 15px;
  color: #7a6b5c;
  line-height: 1.8;
  margin-bottom: 20px;
}

.traits {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.trait-tag {
  padding: 6px 16px;
  font-size: 13px;
  color: #8b7355;
  background: #f0e8da;
  border-radius: 20px;
  font-weight: 500;
}

.result-tip {
  font-size: 13px;
  color: #a89880;
  background: #faf7f2;
  padding: 14px 18px;
  border-radius: 12px;
  margin-bottom: 28px;
  line-height: 1.6;
}

.score-section {
  margin-bottom: 28px;
  text-align: left;
}

.score-title {
  font-size: 13px;
  color: #b8a898;
  margin-bottom: 12px;
  text-align: center;
  letter-spacing: 1px;
}

.score-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.score-bar-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.score-label {
  width: 70px;
  font-size: 13px;
  color: #7a6b5c;
  flex-shrink: 0;
}

.score-bar-track {
  flex: 1;
  height: 8px;
  background: #e8e0d5;
  border-radius: 4px;
  overflow: hidden;
}

.score-bar-fill {
  height: 100%;
  background: #d4c4a8;
  border-radius: 4px;
  transition: width 0.8s ease;
}

.score-bar-fill.active {
  background: linear-gradient(90deg, #c9a87c, #b8936a);
}

.score-count {
  width: 20px;
  font-size: 13px;
  font-weight: 600;
  color: #5b4a3a;
  text-align: right;
}

.btn-restart {
  display: inline-block;
  padding: 12px 40px;
  font-size: 15px;
  font-weight: 600;
  color: #5b4a3a;
  background: #faf7f2;
  border: 1.5px solid #d4c4a8;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 1px;
}

.btn-restart:hover {
  background: #f0e8da;
  border-color: #c9a87c;
}
</style>
