<template>
  <div class="page">
    <div class="header">
      <h1>{{ mode === "edit" ? "编辑客户" : "新增客户" }}</h1>
      <router-link class="btn" :to="{ name: 'CustomerList' }">返回</router-link>
    </div>

    <form class="form" @submit.prevent="onSubmit">
      <div class="row">
        <label>
          客户号
          <input v-model="form.customerCode" placeholder="例如：CUST-0001" required />
        </label>
        <label>
          客户类型
          <select v-model="form.customerType" required>
            <option value="COMPANY">公司</option>
            <option value="INDIVIDUAL">个人</option>
            <option value="GROUP">集团</option>
            <option value="OVERSEAS">境外</option>
          </select>
        </label>
      </div>

      <div class="row">
        <label>
          名称
          <input v-model="form.name" placeholder="客户名称" required />
        </label>
        <label>
          状态
          <select v-model="form.status">
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
            <option value="BLACKLIST">BLACKLIST</option>
          </select>
        </label>
      </div>

      <div class="actions">
        <button class="btn primary" type="submit" :disabled="submitting">
          {{ submitting ? "提交中..." : "提交" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { createCustomer, getCustomer, updateCustomer } from "../../api/customers";
import type { Customer, CustomerType } from "../../types";

type Mode = "create" | "edit";

const props = defineProps<{
  mode: Mode;
  id?: number;
}>();

const submitting = ref(false);

const form = reactive<Customer>({
  id: 0,
  customerCode: "",
  customerType: "COMPANY",
  name: "",
  status: "ACTIVE",
});

const load = async () => {
  if (props.mode !== "edit") return;
  if (!props.id) return;
  const data = await getCustomer(props.id);
  form.id = data.id;
  form.customerCode = data.customerCode;
  form.customerType = data.customerType;
  form.name = data.name;
  form.status = data.status;
};

const onSubmit = async () => {
  try {
    submitting.value = true;
    if (props.mode === "edit") {
      if (!props.id) throw new Error("缺少客户ID");
      await updateCustomer(props.id, {
        customerCode: form.customerCode,
        customerType: form.customerType as CustomerType,
        name: form.name,
        status: form.status,
      });
    } else {
      await createCustomer({
        customerCode: form.customerCode,
        customerType: form.customerType as CustomerType,
        name: form.name,
        status: form.status,
      });
    }
    // 创建/更新后回到列表
    // 这里用 window.location 保证不依赖额外 router hook
    window.location.href = "/";
  } finally {
    submitting.value = false;
  }
};

onMounted(() => {
  load();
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
.btn.primary {
  border-color: #1a73e8;
  background: #1a73e8;
  color: #fff;
}
.form {
  border: 1px solid #eee;
  border-radius: 10px;
  padding: 16px;
  margin-top: 16px;
  background: #fff;
}
.row {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  min-width: 260px;
  flex: 1;
}
input,
select {
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #ddd;
}
.actions {
  display: flex;
  justify-content: flex-end;
}
</style>

