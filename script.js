function Prime(){
         let intputValue = document.getElementById("input").value.trim()
         const n = intputValue;
         let count  = 0;
           for(let i=1; i<=n ; i++){
                if( n%i === 0){
                    count++
                }
           }  
           if(count <= 2){
            document.getElementById("result").textContent = "your number is prime number"
           }           
           else{
            document.getElementById("result").textContent = "your number is not prime nuumber it is composite number"
           }
        
        }

        function palindrome(){
            let intputValue = document.getElementById("input2").value.trim()
             let checkpalindrom = intputValue.split('').reverse().join("")
             if(intputValue == checkpalindrom){
                document.getElementById("palindrome-result").textContent ="given string is palindrome"
             }  
             else{
                document.getElementById("palindrome-result").textContent ="given string is not palindrome"
             }  


        }

        function Anagram(){
            const str1 = document.getElementById("anagraminput1").value.trim()
            const str2 = document.getElementById("anagraminput2").value.trim()
        
            const normalizestr1 = str1.toLowerCase().replace(/[^a-z0-9]/g, '')
            const normalizestr2 = str2.toLowerCase().replace(/[^a-z0-9]/g, '')
        
            const sortingsrt1 = normalizestr1.split("").sort().join("")
            const sortingsrt2 = normalizestr2.split("").sort().join("")
            console.log(sortingsrt1,sortingsrt2)
            
            if(sortingsrt1 == sortingsrt2){
                document.getElementById("anagram-result").textContent = "your strings are anagram "
            }
            else{
                document.getElementById("anagram-result").textContent = "your strings are  not anagram"
            }
           
        
        }