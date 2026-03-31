<template>
  <div class="page">
    <div class="header">
      <h1>客户管理</h1>
      <router-link class="btn" :to="{ name: 'CustomerCreate' }">新增客户</router-link>
    </div>

    <div class="filters">
      <label>
        客户类型：
        <select v-model="type">
          <option :value="''">全部</option>
          <option value="COMPANY">公司</option>
          <option value="INDIVIDUAL">个人</option>
          <option value="GROUP">集团</option>
          <option value="OVERSEAS">境外</option>
        </select>
      </label>

      <label>
        客户名称：
        <input v-model="nameKeyword" placeholder="请输入关键词" />
      </label>

      <button class="btn" @click="reload">查询</button>
    </div>

    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>客户号</th>
            <th>类型</th>
            <th>名称</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in records" :key="row.id">
            <td>{{ row.id }}</td>
            <td>{{ row.customerCode }}</td>
            <td>{{ row.customerType }}</td>
            <td>{{ row.name }}</td>
            <td>{{ row.status }}</td>
            <td>
              <router-link class="link" :to="{ name: 'CustomerEdit', params: { id: row.id } }">编辑</router-link>
              <span class="sep">|</span>
              <a class="link danger" href="javascript:;" @click.prevent="onDelete(row.id)">删除</a>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="meta">
        共 {{ total }} 条
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { deleteCustomer, listCustomers } from "../../api/customers";
import type { Customer, CustomerType } from "../../types";

const props = defineProps<{
  // 给分页/筛选扩展时保留
}>();

const type = ref<CustomerType | "">("");
const nameKeyword = ref("");

const page = ref(0);
const size = ref(10);

const total = ref(0);
const records = ref<Customer[]>([]);

const reload = async () => {
  const res = await listCustomers({
    type: type.value ? (type.value as CustomerType) : undefined,
    name: nameKeyword.value || undefined,
    page: page.value,
    size: size.value,
  });
  total.value = res.total ?? 0;
  records.value = res.records ?? [];
};

const onDelete = async (id: number) => {
  if (!confirm("确认删除该客户吗？")) return;
  await deleteCustomer(id);
  await reload();
};

onMounted(() => {
  reload();
});
</script>

<style scoped>
.page {
  padding: 20px;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
h1 {
  margin: 0;
  font-size: 20px;
}
.btn {
  border: 1px solid #ddd;
  background: #fff;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}
.filters {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  margin: 16px 0;
}
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
}
input,
select {
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
}
.table-wrap {
  border: 1px solid #eee;
  border-radius: 10px;
  overflow: hidden;
}
.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
th,
td {
  padding: 10px 12px;
  border-bottom: 1px solid #f3f3f3;
  text-align: left;
}
thead th {
  background: #fafafa;
}
.meta {
  padding: 10px 12px;
  color: #666;
}
.link {
  color: #1a73e8;
}
.danger {
  color: #d93025;
}
.sep {
  color: #bbb;
  margin: 0 6px;
}
</style>

