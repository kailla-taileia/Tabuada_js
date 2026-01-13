window.addEventListener("DOMContentLoaded", ()=>{

    function calcular(){

        let txtNum = document.getElementById("numero")
        let res = document.querySelector("#res")

        if (txtNum.value.length==0){
            window.alert("[ERROR] insira um número")
            return

        }else{
            let num=Number(txtNum.value)
            let i = 0
            res.innerHTML=''

            for(let i=0 ; i <= 10 ; i=i+1){

               let item =document.createElement("option")
                item.text=`${num} x ${i} = ${num*i}`

                res.appendChild(item)
            }
        }

        
    }
    document.querySelector("#buttonTab").addEventListener("click", ()=>{ calcular()})
})