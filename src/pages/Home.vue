<template>
  <div class="page home-page">
    <div class="card home-card">
      <div class="home-emoji">🎨</div>
      <h1 class="home-title">LifeCanvas</h1>
      <p class="home-subtitle">生活风格测试</p>
      <p class="home-desc">
        8 道简单的问题<br />
        发现你独一无二的生活风格
      </p>
      <button class="btn-start" @click="$emit('start')">
        开始测试
      </button>
      <p class="home-hint">大约 2 分钟 · 点击即选</p>
    </div>
  </div>
</template>

<script setup>
defineEmits(['start'])
</script>

<style scoped>
.home-page {
  width: 100%;
  max-width: 420px;
}

.home-card {
  text-align: center;
  padding: 48px 32px;
}

.home-emoji {
  font-size: 64px;
  margin-bottom: 16px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.home-title {
  font-size: 32px;
  font-weight: 700;
  color: #5b4a3a;
  margin-bottom: 4px;
  letter-spacing: 2px;
}

.home-subtitle {
  font-size: 14px;
  color: #a89880;
  margin-bottom: 24px;
  letter-spacing: 4px;
}

.home-desc {
  font-size: 16px;
  color: #7a6b5c;
  line-height: 1.8;
  margin-bottom: 36px;
}

.btn-start {
  display: inline-block;
  padding: 14px 56px;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(135deg, #c9a87c, #b8936a);
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(185, 147, 106, 0.35);
  letter-spacing: 2px;
}

.btn-start:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(185, 147, 106, 0.5);
}

.btn-start:active {
  transform: translateY(0);
}

.home-hint {
  margin-top: 20px;
  font-size: 12px;
  color: #c4b5a3;
}
</style>
