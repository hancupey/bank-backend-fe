<template>
  <div class="home">
    <div class="home-top">
      <div class="card card-policy">
        <div class="card-title">最新政策</div>
        <div class="scroll-wrap" @mouseenter="pauseScroll" @mouseleave="resumeScroll">
          <div class="scroll-inner" :style="{ transform: `translateY(${-scrollOffset}px)` }">
            <div
              v-for="(item, idx) in displayPolicies"
              :key="idx"
              class="policy-item"
            >
              <span class="policy-tag">{{ item.tag }}</span>
              <span class="policy-text">{{ item.title }}</span>
              <span class="policy-date">{{ item.date }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="card card-todo">
        <div class="card-title">待办事项</div>
        <div class="todo-list">
          <div v-for="(item, idx) in todoList" :key="idx" class="todo-item">
            <span class="todo-dot" :class="'todo-dot--' + item.level"></span>
            <span class="todo-text">{{ item.title }}</span>
            <span class="todo-date">{{ item.date }}</span>
          </div>
          <div v-if="todoList.length === 0" class="empty">暂无待办</div>
        </div>
      </div>
    </div>
    <div class="home-bottom">
      <div class="card card-help">
        <div class="card-title">
          帮助文档
          <a class="more-link" href="javascript:;" @click.prevent="onMoreDocs">更多文档 ›</a>
        </div>
        <div class="doc-list">
          <a v-for="(doc, idx) in docList" :key="idx" class="doc-item" href="javascript:;" @click.prevent="onOpenDoc(doc)">
            <span class="doc-icon">📄</span>
            <span class="doc-text">{{ doc.title }}</span>
          </a>
        </div>
      </div>
      <div class="card card-bank">
        <div class="card-title">银行基本信息</div>
        <div class="bank-info">
          <div class="info-row">
            <span class="info-label">银行名称</span>
            <span class="info-value">示例商业银行股份有限公司</span>
          </div>
          <div class="info-row">
            <span class="info-label">股票代码</span>
            <span class="info-value">601398.SH / 0398.HK</span>
          </div>
          <div class="info-row">
            <span class="info-label">注册地址</span>
            <span class="info-value">北京市西城区复兴门内大街55号</span>
          </div>
          <div class="info-row">
            <span class="info-label">联系电话</span>
            <span class="info-value">010-66108608</span>
          </div>
          <div class="info-row">
            <span class="info-label">统一信用代码</span>
            <span class="info-value">91110000100010499X</span>
          </div>
          <div class="info-row">
            <span class="info-label">官方网站</span>
            <span class="info-value">www.icbc.com.cn</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

interface PolicyItem {
  tag: string;
  title: string;
  date: string;
}

interface TodoItem {
  level: "urgent" | "normal" | "low";
  title: string;
  date: string;
}

interface DocItem {
  title: string;
  url: string;
}

const policies = ref<PolicyItem[]>([
  { tag: "监管", title: "关于进一步加强商业银行信贷风险管理的通知", date: "2026-03-28" },
  { tag: "信贷", title: "2026年度信贷投放指引（第三版）", date: "2026-03-25" },
  { tag: "政策", title: "普惠金融小微企业贷款贴息政策调整说明", date: "2026-03-22" },
  { tag: "合规", title: "反洗钱客户尽职调查工作规范更新", date: "2026-03-20" },
  { tag: "监管", title: "银行业金融机构数据治理指引（修订稿）", date: "2026-03-18" },
  { tag: "信贷", title: "绿色信贷专项支持计划实施细则", date: "2026-03-15" },
  { tag: "政策", title: "关于优化制造业中长期贷款流程的通知", date: "2026-03-12" },
  { tag: "合规", title: "个人信息保护法合规操作手册发布", date: "2026-03-10" },
  { tag: "监管", title: "商业银行资本管理办法过渡期安排公告", date: "2026-03-08" },
  { tag: "信贷", title: "供应链金融业务风险防控指导意见", date: "2026-03-05" },
]);

const todoList = ref<TodoItem[]>([
  { level: "urgent", title: "张三授信申请待审批", date: "03-30" },
  { level: "urgent", title: "李四贷款合同待签署", date: "03-30" },
  { level: "normal", title: "王五企业征信报告待更新", date: "03-29" },
  { level: "normal", title: "赵六授信到期提醒（3天内）", date: "03-29" },
  { level: "low", title: "月度信贷报表待提交", date: "03-31" },
  { level: "low", title: "客户风险分类复核提醒", date: "04-01" },
]);

const docList = ref<DocItem[]>([
  { title: "信贷业务操作手册 v3.2", url: "/docs/credit-manual" },
  { title: "客户准入标准与评级指引", url: "/docs/customer-guide" },
  { title: "授信审批流程说明", url: "/docs/approval-flow" },
  { title: "常见问题 FAQ", url: "/docs/faq" },
  { title: "系统操作培训视频", url: "/docs/training" },
]);

const ITEM_HEIGHT = 44;
const VISIBLE_COUNT = 6;
const scrollOffset = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

const displayPolicies = computed(() => {
  return [...policies.value, ...policies.value];
});

const startScroll = () => {
  if (timer) return;
  timer = setInterval(() => {
    scrollOffset.value += 1;
    const totalHeight = policies.value.length * ITEM_HEIGHT;
    if (scrollOffset.value >= totalHeight) {
      scrollOffset.value = 0;
    }
  }, 40);
};

const pauseScroll = () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
};

const resumeScroll = () => {
  startScroll();
};

const onMoreDocs = () => {
  alert("文档中心功能开发中，敬请期待！");
};

const onOpenDoc = (doc: DocItem) => {
  alert(`即将打开：${doc.title}\n（文档中心功能开发中）`);
};

onMounted(() => {
  startScroll();
});

onBeforeUnmount(() => {
  pauseScroll();
});
</script>

<style scoped>
.home {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: calc(100vh - 52px);
}

.home-top,
.home-bottom {
  display: flex;
  gap: 16px;
}

.card {
  background: #fff;
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 16px;
  box-sizing: border-box;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #111;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-policy {
  flex: 6;
}

.card-todo {
  flex: 4;
}

.card-help {
  flex: 1;
}

.card-bank {
  flex: 1;
}

.scroll-wrap {
  height: calc(44px * v-bind(VISIBLE_COUNT));
  overflow: hidden;
}

.scroll-inner {
  transition: transform 0s linear;
}

.policy-item {
  display: flex;
  align-items: center;
  height: 44px;
  gap: 10px;
  border-bottom: 1px solid #f5f5f5;
  box-sizing: border-box;
}

.policy-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  background: #e8f0fe;
  color: #1a73e8;
  flex-shrink: 0;
}

.policy-text {
  flex: 1;
  font-size: 14px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.policy-date {
  font-size: 12px;
  color: #999;
  flex-shrink: 0;
}

.todo-list {
  height: calc(44px * v-bind(VISIBLE_COUNT));
  overflow-y: auto;
}

.todo-item {
  display: flex;
  align-items: center;
  height: 44px;
  gap: 10px;
  border-bottom: 1px solid #f5f5f5;
  box-sizing: border-box;
}

.todo-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.todo-dot--urgent {
  background: #d93025;
}

.todo-dot--normal {
  background: #f9ab00;
}

.todo-dot--low {
  background: #34a853;
}

.todo-text {
  flex: 1;
  font-size: 14px;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.todo-date {
  font-size: 12px;
  color: #999;
  flex-shrink: 0;
}

.empty {
  text-align: center;
  color: #bbb;
  padding: 40px 0;
  font-size: 14px;
}

.more-link {
  font-size: 13px;
  color: #1a73e8;
  font-weight: 400;
  cursor: pointer;
}

.more-link:hover {
  text-decoration: underline;
}

.doc-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.doc-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  transition: background 0.2s;
}

.doc-item:hover {
  background: #f5f7fa;
  color: #1a73e8;
}

.doc-icon {
  font-size: 16px;
}

.doc-text {
  flex: 1;
}

.bank-info {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.info-label {
  font-size: 13px;
  color: #888;
  flex-shrink: 0;
  width: 90px;
}

.info-value {
  font-size: 14px;
  color: #333;
}
</style>
