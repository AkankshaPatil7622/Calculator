let input = document.getElementById("input");
let btn = document.querySelectorAll("button");
expression = "";
let evaluated = false;
btn.forEach((buttons)=>{
    buttons.addEventListener("click",(e)=>{
      
         if( e.target.innerHTML == '='){
            try{
            if(expression=='0/0'){
            input.innerText = "Invalid format"
            expression = ""
        }
        else{
            expression = eval(expression);
            input.innerText = expression;
            evaluated = true;
        }
                
            }catch(err){
                input.innerText = "Error";
                expression = "";
            }
       }
      
       else if(e.target.innerHTML == 'AC'){
        expression = "";
        input.innerText = expression;
       }
       else if(e.target.innerHTML == 'DEL'){
        if(evaluated){
            expression = expression.toString().slice(0,-1)

        }
        else{
            expression = expression.slice(0,-1)
        }
            input.innerText = expression

       }
       else {
            expression+=e.target.innerHTML;
            input.innerText = expression;
       }
    })
})