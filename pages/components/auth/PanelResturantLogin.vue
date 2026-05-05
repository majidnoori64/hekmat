<template>
    <div>
        <div class="flex justify-center items-center mb-8 ">
            <div>
                <img class=" rounded-md" src="/images/res1.jpg" alt="">
            </div>
        </div>
        <div class="flex justify-center items-center mb-8">
            <div>
                <h6 class="text-xl font-bold"> پنل رستوران های حکمت  </h6>
            </div>
        </div>
        <div v-if="isAcceptor" class="flex justify-center items-center flex-col ">
            <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full">
                <v-text-field class="md:w-full sm:w-full" v-model="idAcceptor" placeholder="شناسه پذیرنده" type="number"/>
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
            <div class="mb-4 mb-4 md:w-full lg:w-sm sm:w-full">
                <v-btn @click="login" class="md:w-full" label=" ورود "></v-btn>
            </div>
            
            <div class="mb-4 mb-8 md:w-full lg:w-sm sm:w-full flex justify-between">
                <v-btn @click="reSend" class="md:w-full ml-3" label=" ارسال مجدد کد "></v-btn>
                <v-btn @click="editId" class="md:w-full" label=" اصلاح شناسه "></v-btn>
            </div>
        </div>
    </div>
  
</template>

<script setup>
import VBtn from "../../../components/base/VBtn"
import VTextField from "../../../components/base/input-form/VTextField.vue"
import { useTimer } from "../../../composables/useTimer"
const { formattedTime, startTimer , stopTimer } = useTimer(60)
const emit = defineEmits(['isLogin'])
const idAcceptor = ref(null)
const isAcceptor = ref(true)
const isOtp = ref(false)

const sendOtp = () => {
    if(idAcceptor) {
        isOtp.value = true
        isAcceptor.value = false
        startTimer()
    }
}
const reSend = () => {
    stopTimer()
    startTimer()

}
const editId = () => {
    isOtp.value = false
    isAcceptor.value = true
}
const login = () => {
    emit('isLogin')

}


</script>

<style>

</style>