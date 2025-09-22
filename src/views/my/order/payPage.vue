<template>
    <div>
    </div>
  </template>
  
  <script>
 import {addOrder,orderRepay} from '@/api/order'
  
  export default {
    data() {
      return {
      };
    },
    mounted() {
      this.fetchPaymentData();
    },
    methods: {
      fetchPaymentData() {
        console.log(this.$route.query.toPayData);
        let repayData=null
        if(this.$route.query.toPayData.orderId){
          repayData=orderRepay
        }else{
          repayData=addOrder
        }
        repayData(this.$route.query.toPayData).then(response => {
            console.log(response);
            
            // 创建一个临时元素来处理返回的表单内容
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = response;
            const formElement = tempDiv.querySelector('form');
            if (formElement) {
              // 将表单添加到文档中并提交
              document.body.appendChild(formElement);
              formElement.submit();
            }
          })
         .catch(error => {
            console.error('获取支付数据失败', error);
            // 这里可以添加更友好的错误提示逻辑
          });
      }
    }
  };
  </script>