<template>
  <div id="life-canvas">
    <Home v-if="page === 'home'" @start="start" />
    <Question
      v-else-if="page === 'question'"
      :question="currentQuestion"
      :current="currentIndex + 1"
      :total="questions.length"
      @answer="handleAnswer"
    />
    <Result
      v-else-if="page === 'result'"
      :result="finalResult"
      :answers="answers"
      @restart="restart"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Home from './pages/Home.vue'
import Question from './pages/Question.vue'
import Result from './pages/Result.vue'
import { questions as questionData } from './data/questions.js'
import { calculateResult } from './utils/score.js'

const page = ref('home')
const questions = questionData
const currentIndex = ref(0)
const answers = ref([])

const currentQuestion = computed(() => questions[currentIndex.value])
const finalResult = computed(() => calculateResult(answers.value))

function start() {
  currentIndex.value = 0
  answers.value = []
  page.value = 'question'
}

function handleAnswer(type) {
  answers.value.push(type)
  if (currentIndex.value < questions.length - 1) {
    currentIndex.value++
  } else {
    page.value = 'result'
  }
}

function restart() {
  page.value = 'home'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  background: #f5f0eb;
  color: #3d3226;
  min-height: 100vh;
}

#life-canvas {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.card {
  background: #fffdf9;
  border-radius: 24px;
  box-shadow: 0 8px 40px rgba(61, 50, 38, 0.08);
}
</style>
