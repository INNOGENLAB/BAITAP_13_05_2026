"use strict";
// lấy ra dữ liệu của 2 ô
document.addEventListener("DOMContentLoaded", () => {
    let numberInp1 = document.querySelector(".number-inp1");
    let numberInp2 = document.querySelector(".number-inp2");
    let result = document.querySelector(".result");
    //
    const buttons = document.querySelectorAll(".operator-btn");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const dataOp = btn.getAttribute("data-op");
            const numA = Number(numberInp1.value);
            const numB = Number(numberInp2.value);
            let output;
            // dữ liệu không hợp lệ
            if (isNaN(numA) || isNaN(numB)) {
                console.log(`dữ liệu không hợp lệ`);
                return;
            }
            switch (dataOp) {
                case `+`:
                    output = numA + numB;
                    break;
                case `-`:
                    output = numA - numB;
                    break;
                case `*`:
                    output = numA * numB;
                    break;
                case `/`:
                    output = numA / numB;
                    break;
                case `^`:
                    output = Math.pow(numA, numB);
                    break;
                case `√`:
                    output = Math.sqrt(numA);
                    break;
                default:
                    console.log(`lỗi: không thể tính toán`);
                    result.textContent = "lỗi: không thể tính toán";
                    return;
            }
            console.log(output);
            result.innerHTML = output.toString();
        });
    });
});
//# sourceMappingURL=script2.js.map