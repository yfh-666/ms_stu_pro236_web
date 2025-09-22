<template>
    <div class="bottom">
            <div class=" flex-ai_around ">
                <div class="three-item flex-jc_around">
                    <div class="item flex">
                        <!-- <img src="./../img/icon/安全盾icon.png" alt=""> -->
                        <div class="text" style="margin: auto;">7天无理由退换</div>
                    </div>
                    <div class="item flex">
                        <!-- <img src="./../img/icon/安全盾icon.png" alt=""> -->
                        <div class="text" style="margin: auto;">满99元全场免邮</div>
                    </div>
                    <div class="item flex">
                        <!-- <img src="./../img/icon/安全盾icon.png" alt=""> -->
                        <div class="text" style="margin: auto;">100%品质保证</div>
                    </div>
                </div>
                <!-- <img src="./../img/icon/黑猫logo.png" class="logo"> -->
                <div class="more flex-jc_center">
                    <div class="one">首页</div>
                    <div> &nbsp;| &nbsp;</div>
                    <div class="one">全部商品</div>
                    <div> &nbsp;|&nbsp; </div>
                    <div class="one">关于我们</div>
                    
                </div>
                <div class="owner">商城版权所有 © 2012-2021 </div>

            </div>
    </div>
</template>
<style lang="scss" scoped>
.bottom{
    margin-top: 20px;
    position: relative;
    height: 336px;
    background-color: rgb(47,47,47);
    .three-item{
        padding-top: 40px;
        .item{
            color: white;
        }
    }
    .logo{
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top:170px;
    }
    .more{
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top:235px;
        color: rgb(136,136,136);
    }
    .owner{
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top:270px;
        color: rgb(136,136,136);
    }
    
}

</style>