<template>
    <div>
        <Heder />
        <div class="flex justify-center items-center  mb-8">
            
            <h6 class="text-xl font-bold">ورود به حساب حکمت </h6>
            
        </div>
        <div v-if="isIdCart" class="flex justify-center items-center flex-col ">
            <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
                <v-text-field class="md:w-full sm:w-full" v-model="cartId" placeholder=" شناسه کارت حکمت" type="number"/>
            </div>
            <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
                <v-btn @click="sendOtp" class="md:w-full" label="درخواست ورود با OTP"></v-btn>
            </div>
        </div>
        <div v-if="isOtp" class="flex justify-center items-center flex-col ">
            <div class="mb-4 mb-4 md:w-full lg:w-sm sm:w-full">
                <v-text-field class="md:w-full sm:w-full" placeholder="کد دریافت شده"/>
            </div>
            <span  class="mb-4 text-black">{{ formattedTime }}</span>
            <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
                <v-btn @click="login" class="md:w-full" label=" ورود "></v-btn>
            </div>
            <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full flex justify-between">
                <v-btn @click="reSend" class="md:w-full ml-3" label=" ارسال مجدد کد "></v-btn>
                <v-btn @click="editId" class="md:w-full" label="اصلاح شناسه کارت  "></v-btn>
            </div>
        </div>
    </div>
  
</template>

<script setup>
import Heder from "./Heder.vue"
import VBtn from "../../../components/base/VBtn"
import VTextField from "../../../components/base/input-form/VTextField.vue"
const { formattedTime, startTimer , stopTimer } = useTimer(60)
const emit = defineEmits(['isLogin'])
const cartId = ref(Number)
const isIdCart = ref(true)
const isOtp = ref(false)

const sendOtp = () => {
    if(cartId) {
        isOtp.value = true
        isIdCart.value = false
        startTimer()
    }
}
const reSend = () => {
    stopTimer()
    startTimer()

}
const editId = () => {
    isOtp.value = false
    isIdCart.value = true
}
const login = () => {
    emit('isLogin')
}

</script>

<style>

</style>