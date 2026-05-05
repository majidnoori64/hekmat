<template>
<div>
    <Heder />
    <div class="flex justify-center items-center  mb-8">
            
        <span class="text-xl font-bold"> میزان اعتبار 3122000 ریال </span>
            
    </div>
    <div class="flex justify-center items-center mb-8">
            <span class="text-xl font-bold">   پرداخت از اعتبار  </span>
        </div>
    <div v-if="isProce" class="flex justify-center items-center flex-col ">
        
        <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
            <v-text-field class="md:w-full sm:w-full" v-model="price" placeholder="مبلغ" type="number"/>
        </div>
        <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
            <v-btn @click="sendOtp" class="md:w-full" label="درخواست ورود با OTP"></v-btn>
        </div>
    </div>
     <div v-if="isOtp" class="flex justify-center items-center flex-col ">
        <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
            <v-text-field class="md:w-full sm:w-full" placeholder="کد دریافت شده"/>
        </div>
        <span  class="mb-4 text-black">{{ formattedTime }}</span>
        <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
            <v-btn @click="payment" class="md:w-full" label=" پرداخت "></v-btn>
        </div>
             
        <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full flex justify-between">
            <v-btn @click="reSend" class="md:w-full ml-3" label=" ارسال مجدد کد "></v-btn>
            <v-btn @click="editId" class="md:w-full" label="اصلاح مبلغ  "></v-btn>
        </div>
        
    </div>
    <div class="h-[.1rem] w-full bg-[#000] mb-6"></div>
    <div class="flex justify-center items-center flex-col ">
        <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full flex justify-between">
            <v-btn class="md:w-full ml-3" label="خروج از کارت مشتری "></v-btn>
            <v-btn @click="editId" class="md:w-full" label="گزارشات "></v-btn>
        </div>
    </div>
</div>
    
</template>

<script setup>
import Heder from "./Heder.vue"
import VBtn from "../../../components/base/VBtn"
import VTextField from "../../../components/base/input-form/VTextField.vue"
const { formattedTime, startTimer , stopTimer } = useTimer(60)
const emit = defineEmits(['isPayment'])
const price = ref(null)
const isProce = ref(true)
const isOtp = ref(false)

const sendOtp = () => {
    if(price) {
        isOtp.value = true
        isProce.value = false
        startTimer()
    }
}
const reSend = () => {
    stopTimer()
    startTimer()

}
const editId = () => {
    isOtp.value = false
    isProce.value = true
}
const payment  = () => {
    emit('isPayment')
}
</script>

<style>

</style>