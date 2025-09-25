// let a = 24;
// while (a < 100) {
//     a += 7;
//     if  (a + 7 >= 100) {
//         break;
//     }

// }

// console.log(a);

// let a = 23;
// while (a < 100) {
//     a +=7;
//     if (a + 7 >= 100 ) {
//         break;
//     }
//     console.log(a);

// }

// console.log(a);

// let val = prompt("eded daxil edin")
// let count = 1
// while(count < val) {
//     console.log("I know how to use cycles : ", count);
//     count++;
// }

// let ad = "Ikram.is.frontend.developer"
// console.log(ad.indexOf("m"));
// console.log(ad.toUpperCase())
// console.log(ad.toLowerCase());
// console.log(ad.split("."));
// console.log(ad.lastIndexOf());
// console.log(ad.replace("r", "a"));
// console.log(ad.replaceAll("a", "r"));


// let weekday = "7"

// if (weekday === 1) {
//     console.log("Bazar ertesi");
// }  else if (weekday === "2") {
//     console.log("Cersenbe axsami");

// }   else if (weekday === "3") {
//     console.log("Wednesday");

// }   else if (weekday === "4") {
//     console.log("Thursday");

// }   else if (weekday === "5") {
//     console.log("Friday");

// }   else if (weekday === "6") {
//     console.log("Saturday");

// }   else if (weekday === "7") {
//     console.log("Bazar gunu");

// }   else {
//     console.log("Yanlisdir");

// }




// let weekday = "3"

// switch(weekday) {
//     case "1":
//         console.log("Monday");
//     break;
//     case "2":
//         console.log("Tuesday");
//     break;
//     case "3":
//         console.log("Cersenbe");
//     break;
//     case "4":
//         console.log("Thursday");
//     case "5":
//         console.log("Friday");
//     break;
//         case "6":
//         console.log("Senbe Gunu");
//     break;
//         case "7":
//         console.log("BAzar gunu");
//     break;
//         default:
//     console.log("YAnlis deyer daxil etmisiz");

// }


// let a = 10

// if (a>0) {
//     console.log("Cavab dogrudur");   
// } else if(a < 0) {
//     console.log("Cavab yanlisdir");

// } else {
//     console.log("isteyiniz yanlisdir");

// }

// let a = 3

// a > 0 ? console.log("DUzdur") : console.log("Hamisi sefdi")

// ## Task-38

// **Qiymətə Görə Nəticə (switch-case)** <br>
// Qiymət verilir (0-100). Aşağıdakı qaydaya əsasən nəticəni `switch-case` ilə yazın:

// - 90-100: Əla
// - 75-89: Yaxşı
// - 60-74: Orta
// - 0-59: Zəif

// let point = 25

// switch(true) {
//     case (point >= 90 && point <= 100): 
//         console.log("Ela");
//     break;
//     case (point >= 75 && point <= 89):
//         console.log("Yaxsi");
//     break;
//     case (point >= 60 && point <= 74):
//         console.log("orta");
//     break;
//     case (point >= 0 && point <= 59):
//         console.log("Zeif")
//     break;
// }





// let age = "18"

// if (age >= 18) {
//     console.log("Bomba yasdasan");

// }  else {
//     console.log("dur oppan");

// }

// ## Task-25

// Üç ədədin ortancılını tapmaq üçün proqram yazın.
// İstifadəçidən bir bildirişlə üç ikirəqəmli ədəd daxil etməsini xahiş edin.
// Konsola orta ədədi, yəni nə ən böyüyü, nə də ən kiçiyini çıxarmayın.
// İstifadəçi bir neçə eyni nömrə daxil edibsə, xəta bildirişi çıxarın.

// Məsələn:

// - "45 46 47"
// - "47 46 45"
// - "46 45 47"
// - "46 47 45"

// let num = "10 1 8"
// let str = num.trim().split(" ").map(Number).sort((a,b) => a-b)

// let num1 = str[0]
// let num2 = str[1]
// let num3 = str[2]

// if (num1 === num2 || num2 === num3 || num3 === num1) {
//     console.log("Eyni regemleri qeyd elemisiz");    
// }  else {
//     console.log(`Ortancil eded: ${num2}`);

// }


// let value = "M"

// let gender = value === "M" ? "Male" : value === "F" ? "Female" : null

// console.log(gender);

// let num1 = [10,25,30,78]
// let num2 = [23,84,12,8]

// console.log(Math.max(...num1) - Math.min(...num2));


// let randomNum = Math.trunc(Math.random() * 100)
//     if (randomNum <= 50) {
//         console.log(randomNum);
//     }



// ## Task-30

// İstifadəçi tərəfindən daxil edilmiş tarixin təsvirini çıxarın.
// İstifadəçidən tarixi «2009.12.19» formatında daxil etməyi xahiş edin.
// Tarixin təsvirini «19 Dekabr 2009-cu il» formatında çıxarın.
// Daxil edilmiş dəyərə validator əlavə edin.
// İstifadəçi səhv formatda dəyər daxil edərsə, «Yanlış dəyər daxil edilib» bildirişi göstərin.

// let tegvim = "2009.12.19"
// let list = tegvim.split(".")

// let day = list [2]
// let year = list [0]
// let month = list [1]

// if (month > 0 && month < 13) {
//     switch (month) {
//           case "1": 
//         case "01":
//          month = "Yanvar"
//         break;
//         case "12":

//         month = "Dekabr"
//         break;
//     }
// }   else {
//     console.log("Yanlis daxil etmisiniz")
// }

// console.log(`${day} ${month} ${year}`)




// let tegvim = "2009.13.19"
// let list = tegvim.split(".")

// let day = list [2]
// let year = list [0]
// let month = list [1]

// if (month > 0 && month < 13) {
//     switch (month) {
//         case "01":
//           case "1":      
//         month = "Yanvar"
//             break;
//         case "2":
//             case "02":
//                 month = "Fevral"
//                 break;
//          case "03":
//             case "3":
//                 month = "Mart"   
//         default:
//             break;
//     }
// }   else {
//     console.log("Yanlis tarix daxil etmisiniz");
// }

// console.log(`${day} ${month} ${year}`)







// ### Task-18
// İstifadəçidən iki tam ədəd daxil etməsini xahiş edin.
// Kiçik ədəddən böyük ədədə qədər olan bütün ədədlərin kvadratlarını konsola çıxarın.
// Məsələn: 3 və 6 daxil edildikdə 9, 16, 25, 36 göstərilməlidir.

// let a = "2"
// let b = "8"

// if (a > b) {
//     let c = a;
//     a = b;
//     a = c
// } for (let i = a; i <= b; i++) {
//     console.log(i**2);
// }


// ### Task-04

// ```
// Bütün ikirəqəmli tək ədədlərin cəmini konsola çıxaran proqram yazın.

// let num = 11
// let sum = 0

// while(num < 100) {
//     sum = num + sum;
//     num = num + 2
// }

// console.log(sum);


// ### Task-03

// ```
// Sonu 0 ilə bitən bütün üçrəqəmli ədədləri konsola çıxaran proqram yazın.

// let a = 100

// while (a <= 990) {
//    if (a % 10 === 0) {
//         console.log(a)
//         a +=10
//    } 
// }

// ### Task-05

// ```
// İstifadəçinin daxil etdiyi ədədin bölünəni olan bütün üçrəqəmli ədədlərin cəmini hesablayan proqram yazın.

// let bolen = 7;
// let num = 100;
// let sum = 0;

// while(num <= 999) {
//    if(num % bolen === 0) {
//       sum +=num;
//    } 
//    num++;
// }

// console.log(sum);

// let a = 10
// let b = 6

// a = b + a;
// b = a - b;
// a = a - b;

// console.log(a,b);


// 19


// ## Task-01

// ```
// İstifadəçi adını parametr kimi qəbul edən və konsola
// «[İstifadəçi adı] is active now» mesajı çıxaran funksiya tərtib edin.
// Funksiyanı 3 müxtəlif ad üçün çağırın.

// function adlar (userName) {
//    console.log(`${userName} is active now`);

// }

// adlar("Ali")
// adlar("Vali")
// adlar("Peri")




// ## Task-02

// ```
// Parametr olaraq üç ədəd qəbul edən və konsolda ən böyüyünü göstərən bir funksiya tərtib edin.
// Fərqli arqumentlərlə funksiyanı üç dəfə çağırın.


// function boyuk (a,b,c) {
//    console.log(Math.max(a,b,c));
// }

// boyuk(12,45,67)
// boyuk(12,45,67)
// boyuk(12,45,67)



// ## Task-03

// ```
// Rubl və dollarla hesab qəbul edən və bütün hesablardakı məbləğin
// cəmin rublla göstərən funksiya yazın.
// Tutaq ki, müştərinin rubl hesabında 1200 rubl, dollar hesabında isə 20 dollar var.
// Bir dollar üçün məzənnə 75 rubl təşkil edir.
// Bu halda, funksiya belə mesaj göstərməlidir: Bütün depozitlər üzrə məbləğ: 2700 rubl.


// function sum (rub,usd) {
//    let result = rub + usd * 75
//    console.log(result);

// }

// sum(1200, 30)


// ## Task-05

// ```
// Parametr kimi iki ədəd qəbul edən və onlardan ən kiçiyini qaytaran min() funksiyası tərtib edin.


// function min (a,b) {
//    console.log(Math.min(a,b))
// }

// min(23,17)


// // ## Task-06

// // ```
// // Parametr kimi iki ədəd və riyazi əməliyyatın işarəsini qəbul edən və
// // bu riyazi əməliyyatın nəticəsini qaytaran calc funksiyasını yazın.
// // Məsələn, calc(4, 6, '+');  //  10 qaytaracaq

// function calc (a,b,sum) {
//    switch (sum) {
//       case "+":
//          console.log(a + b);

//          break;
//       case "-":
//          console.log(a-b)

//       default:
//          break;
//    }
// }

// calc(4,6, "-")

// ## Task-07

// ```
// Altı rəqəmli ədəd qəbul edən və ilk üç rəqəminin cəminin ikinci üç rəqəminin cəminə bərabər
// olduğunu yoxlayan isLucky funksiyasını yazın.
// Bilet uğurlu olarsa, funksiya true, uğursuz olarsa, false qaytarmalıdır.
// Məsələn, isLucky(234801);  // true qaytaracaq


// function result (number) {
//    let num = String(number)
//    let firstNumber = +num[0] + +num[1] + +num[2]
//    let secondNumber = +num[3] + +num[4] + +num[5]

//    return firstNumber === secondNumber

//  }

// console.log(result(123123))


// ## Task-08

// ```
// Funksiya parametr kimi bir neçə sözdən ibarət mətn qəbul edir.
// Funksiya geriyə eyni mətni qaytarmalıdır, lakin içindəki hər söz böyük hərflə başlamalıdır.
// Məsələn, capitalizeWords('Hello my name is Harry'); // 'Hello My Name Is Harry' qaytaracaq.

// let metn = "Harry Maguire"

// function boyukHerf(metn) {
//    console.log(metn.toUpperCase());

// }

// boyukHerf(metn)


// ## Task-09

// ```
// Bir ədədi parametr kimi qəbul edən və cüt olduqda true,
// tək olduqda isə false qaytaran isEven() funksiyasını yazın.


// function isEven(a) {
//    if(a % 2 === 0) {
//       return true;
//    } else return false;
// }
// console.log(isEven(7));
// console.log(isEven(8))


// ## Task-10

// ```
// Telefon nömrəsini parametr kimi qəbul edən ısvalidnumber() funksiyasını yazın.
// Telefon nömrəsi 11 rəqəmdən ibarət olduqda və +7 ilə başladıqda, funksiya true qaytarır.
// +7123456789

// function nomre(a) {
//    let baslig = a.startsWith("+7");
//    let uzunlug = a.length === 12;

//    return baslig && uzunlug;


// }


// console.log(nomre("+71234432344"))
// console.log(nomre("+712344232344"))


// ## Task-12

// ```
// Verilmiş ədədin sadə olub-olmadığını yoxlayan `isPrime()` funksiyasını yazın.
// Məsələn, `isPrime(7)` çağırıldıqda `true`, `isPrime(8)` çağırıldıqda `false` qaytarmalıdır.


// 1----
// function num(regem) {
//    let b = regem.split("").join(" ");
//     if (regem < 99) {
//       return b
//     }
// }

// console.log(num("16"))



// 2---

// function plus(params) {
//    let b = String(params)
//    console.log(b.length)

// }

// plus(135)


// function hasil(param) {
//    let eded = param.split("")
//    a = eded[0]
//    b =  eded[1]
//    c = eded[2]
//    let d = a * b * c;
//    return d;
// }

// console.log(hasil("134"))

    // 1---
// Üç addan ibarət massiv yaradın.
// Massivin ikinci elementinin dəyərini “Classified” ilə əvəz edin.
// Massivi konsola çıxarın.

// let ad = "Alma,armud,banan";
// let b = ad.split(",")
// b [1] = "Classfield";

// console.log(b);


// Massiv verilib. "Episode 4: New Hope" kimi mesajları ardıcıl olaraq konsola çıxarın.
// Massiv elementlərin düzün.
// let arr = ['New Hope', 'The Empire Strikes Back', 'Return of the Jdi'];
// //Episode 4: New Hope
// //Episode 5: Empire strikes back
// //Episode 6: Return of the Jdi

// let arr = ['New Hope', 'The Empire Strikes Back', 'Return of the Jdi'];
// for (let i = 0; i < arr.length; i++) {
//     console.log(`Episode ${i + 4}: ${arr[i]} `);
// }

//     3----
// let salary = [
//     [60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60],
//     [75, 75, 75, 75, 75, 75, 70, 77, 75, 75, 70, 75],
//     [150, 150, 150, 150, 150, 150, 150, 150, 150, 150, 150, 180],
//     [65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65],
//     [80, 80, 80, 80, 80, 80, 80, 105, 105, 105, 105, 105],
//     [65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65],
//     [80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 120],
//     [65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65, 65],
//     [80, 80, 80, 80, 80, 80, 80, 90, 90, 90, 90, 90],
//     [75, 75, 75, 75, 75, 75, 75, 75, 75, 75, 70, 75],
// ];
// Şöbə işçilərinin əmək haqqını təhlil etmək üçün proqram tərtib edin.
// Şöbədə müxtəlif maaşlarla 10 nəfər çalışır. Şöbə işçilərinin əmək haqlarını təhlil etmək
// üçün proqram tərtib edin.
//  - Bütün bir departamentin bir il üçün ümumi maaşlarının cəmini qaytaran bir funksiya yazın.
// salary massivi əsasında il ərzində bütün işçilərin maaşlarının cəmini qaytaran
//  getAnnualSalary() funksiyasını yazın.
// - Ay nömrəsinə görə işçilərin aylıq maaşlarını massiv halında almaq üçün funksiya yazın.
// Ayın nömrəsini parametr kimi qəbul edən və salary massivindən
//  həmin ay üçün işçi maaşlarını massiv halında qaytaran getMonthlySalary() funksiyasını yazın.
// Ayın nömrəsi elementin indeks nömrəsi ilə eyni deyil.
// - Rüb ərzində maaşların ümumi cəmini qaytaran funksiya yazın.
// Parametr kimi rübün rəqəmini (1, 2, 3 və ya 4) qəbul edən və
//  salary massivi əsasında həmin rüb üçün şöbənin bütün
// işçilərinin maaşlarının cəmini qaytaran getQuarterSalary() funksiyasını yazın.
// Rüb - 3 aylıq bir müddətdir.

    // 3---
// İstifadəçidən beş ədəd elementi daxil etməyi tələb edən, onları massivə yazan və
// ən kiçik ədədi konsola çıxaran proqram yazın.


    // 4---
// function eded(a,b,c,d,e) {
//     let arr = [a,b,c,d,e];
//     let kicik = Math.min(arr...);
//     console.log(kicik);
    
// }

// eded(10,30,40,50,60);



    // 5---
// Verilən mətn tip dəyərdəki vergülləri nöqtəli vergüllə əvəz edin.
// '32, 31, 34, 36, 31' mətni verilmişdir ,İçindəki vergülləri nöqtəli
// vergüllə əvəz edin.(Massivden sitifade ederek)(join)

// let arr = ("32, 31, 34, 36, 31")
// let b = arr.split(",")
// console.log(b.join(";"));

    // 6---
// Üç qrup yoldaşının adlarından ibarət massiv yaradın;
// Başqa bir qrup yoldaşının adını massivin sonuna əlavə edin;
// İlk adı silin;
// Massivi konsola çıxarın.

// let group = ["Eli", "Veli", "Pirveli"]
// let ad = group.shift()
// let add = 