function 나의기능() {
    alert("기능이 실행됐어요!")
}
// undefined
나의기능()
// undefined
setTimeout(나의기능, 1)
// 119
setTimeout(나의기능, 1000)
// 127