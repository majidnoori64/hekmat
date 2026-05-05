

<template>
  <div class="flex justify-center">
    <div class="p-7 max-w-[480px] h-screen bg-gray-100">
      <PanelResturantLogin v-if="isloginAccount" @isLogin="loginAccount" />
      <LoginAccount v-if="isloginHekmat" @isLogin="loginHekmat" />
      <PaymentCredit v-if="isPayment" />
    </div>
  </div>
</template>
<script setup >
import PanelResturantLogin from "./components/auth/PanelResturantLogin.vue";
import LoginAccount from "./components/auth/LoginAccount.vue";
import PaymentCredit from "./components/auth/PaymentCredit";

const isloginAccount = ref(true);
const isloginHekmat = ref(false);
const isPayment = ref(false)

const loginAccount = () => {
  isloginAccount.value = false;
  isloginHekmat.value = true;
};
const loginHekmat = () => {
    isloginHekmat.value = false
    isPayment.value = true
  
};
</script>
