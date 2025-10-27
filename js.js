// let a = 0

// if (a % 2 == 0) {
//     console.log("juft");
// }

// if (a % 2 == 1) {
//     console.log("toq");
// }
//  if ( a <= 0) {
//     console.log("toq emas juft emas" );
    
//  }

// let hafta = 4
// if (hafta == 1) {
//     console.log("dushanba");   
// }
// if (hafta == 2) {
//     console.log("seshanba");    
// }
// if (hafta == 3) {
//     console.log("choshanba");
// }
// }if (hafta == 4) {
//     console.log("payshanba");
    
// }if (hafta == 5) {
//     console.log("juma");
    
// }if (hafta == 6) {
//     console.log("shanba");
    
// }if (hafta == 7) {
//     console.log("yakshanba");
    
// }



// let ball = 85
// if (ball>=90 && ball<=100 ) {
//     console.log("5");  
// }
// if (ball>=80 && ball<=89) {
//     console.log("4");
    
// }
// if (ball>=70 && ball<=79) {
//     console.log("3");
    
// }
// if (ball>=60 && ball<=69) {
//     console.log("2");
    
// }if (ball>=0 && ball<=59) {
//     console.log("1");
    
// }


// let a = 18
// let b = 12
// let c = 13
// if ( a>b && a>c) {
//     console.log(a);
    
// }
// if (b>a && b>c) {
//     console.log(b);
// }
// if (c>a && c>b) {
//     console.log(c);
    
// }


// let ismlar = ["Sultonboy", "Azizbek", "Toxir"]
// console.log(ismlar [1]);


  
// for ( i = 5; i<= 1000; i=i+5) {
//     console.log(i);
    
// }

// let rangsizGullar =['Aziz', "Ra'no",'Barno', 'Laylo','Lziza','Guliya',]
//     console.log(rangsizGullar[2]);
    


// for(let i = 1; i <= 15; i+=2){
//     console.log(i)
// }


// let a = 0
// for(let i = 1; i <= 10; i++){
//     a+=i
//     console.log(a)
// }





// let a = 1
// for(let i = 1; i <= 5; i++){
//     a*=i
//     console.log(a)
// }



// let a = 0
// for(let i = 1; i <= 10; i++){
//     a=i*i
//     console.log(a)
// }


// let sonlar = [7,9,22,14,23,15,1]
// let u = sonlar.length
// for (i=0;i<=u;i++){
//     console.log(sonlar[i]);

// }



// let  = mevalar ["apple", "banana", "pear", "grape"];
// for (let i = 0; i < mevalar; i++) {
//     console.log(mevalar[i]);
// }
    








    //  let numbers =[1,2,3,4,5]
    //  let sum =0
    //  sum = 0
    //  for (i= 0; i<numbers.length; i++){
    //     sum = sum + numbers[i]

    //     if 
    //  }
    //  console.log(sum/numbers.length);
     
//     let arr = [7,2,12,5,9,79,77,99]  
//     let max = arr[0];
//     for (let i = 1; i > arr.length; i++) {
//     if (arr[i] < max) {
//      max = arr[i];
//   }
// }
// console.log( max);





// function yigindi(a,b) {
//     console.log(a+b);
    
// }



//  function juftmi(n) {
//     if(n%2==0){
//         console.log("juft" );
        
//     }
//     else{
//         console.log("toq");
        
//     }
    
//  }   

// juftmi(8)

// function  faktarial(n) {
//     let c = 1
//     for (i=1;i<=n;i++)
//         console.log();
        
//     }










//     let rondom = Math.floor (Math.random()*10)

//     let maxUrinish = 3

//     alert("o'yinga xush kelibsiz. 1 dan 10 gacha sonni topishingizni  kerak bo'ladi sizdan 3 ta urinish bor ")
//     while(maxUrinish >0){
//     let son =prompt(`1 dan 10 gacha raqam kiriting (sizda $ {maxUrinish  }urinish bor)`)

//         son = Number(son)

//         if (isNaN(son)|| son < 1 || son > 10){
//             alert(" !!Siz 1 dan 10 raqami kiritmadingiz!!!")
//             continue //davom etish 

//         }
//         else if (rondom == son){
//             alert("siz g'alaba qozondingiz✅✅✅")        
//             }
//             else if(son > rondom){
//                 alert("Kata son kiriting .iltimos kicikroq son  kiriting")
//             }
//             else if(son <rondom){
//                 alert("siz kicik son kiritingiz .iltimos kattaroq son kiriting")
//             }


//     maxUrinish --   
// }
// // console.log(rondom);

//      if (maxUrinish===0){
//     alert(`siz yutqazdingiz!!❌❌❌  tog'ri javob ${rondom}`)
//      }







// let Kumush = {
//     ism :'Kumush',
//     familiya: "Ozodova",
//     yosh:"14",
    

// }
// console.log(Kumush);


// let Kumush = document.getElementById("Kumush")
// // console.log(Kumush);

// // textContent
// Kumush.textContent = "ozodova"
// let ol = document.getElementById('ol')
// ol.innerHTML = `<li>Ozodova</li>`

    function creat() {
        let div = document.getElementById('div')
        let h1 = document.createElement('h1')
        h1.textContent = "darsga diqat qilinglar"
        h1.id = "h1"
        return div. appendChild(h1)
    }

        const del = ()=>{
            let d = document.getElementById('h1')
            return d.remove()
        }