<template>
  <div class="page question-page">
    <!-- 进度条 -->
    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: (current / total) * 100 + '%' }"></div>
    </div>
    <p class="progress-text">Question {{ current }} / {{ total }}</p>

    <!-- 题目卡片 -->
    <div class="card question-card" :key="question.id">
      <h2 class="question-title">{{ question.title }}</h2>
      <div class="options">
        <button
          v-for="(opt, i) in question.options"
          :key="i"
          class="option-btn"
          @click="$emit('answer', opt.type)"
        >
          <span class="option-emoji">{{ optionEmojis[i] }}</span>
          <span class="option-text">{{ opt.text }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  question: { type: Object, required: true },
  current: { type: Number, required: true },
  total: { type: Number, required: true },
})

defineEmits(['answer'])

const optionEmojis = ['🌿', '📚', '🛏', '🍕']
</script>

<style scoped>
.question-page {
  width: 100%;
  max-width: 420px;
}

.progress-bar {
  width: 100%;
  height: 4px;
  background: #e8e0d5;
  border-radius: 2px;
  margin-bottom: 8px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #c9a87c, #d4b896);
  border-radius: 2px;
  transition: width 0.4s ease;
}

.progress-text {
  text-align: center;
  font-size: 12px;
  color: #b8a898;
  margin-bottom: 20px;
  letter-spacing: 1px;
}

.question-card {
  padding: 36px 28px;
  text-align: center;
}

.question-title {
  font-size: 20px;
  font-weight: 600;
  color: #5b4a3a;
  margin-bottom: 32px;
  line-height: 1.6;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 16px 20px;
  font-size: 16px;
  color: #5b4a3a;
  background: #faf7f2;
  border: 1.5px solid #e8e0d5;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.25s ease;
  text-align: left;
}

.option-btn:hover {
  background: #f0e8da;
  border-color: #c9a87c;
  transform: translateX(4px);
}

.option-btn:active {
  background: #e8dcc8;
  transform: translateX(2px);
}

.option-emoji {
  font-size: 24px;
  flex-shrink: 0;
}

.option-text {
  font-weight: 500;
}
</style>
