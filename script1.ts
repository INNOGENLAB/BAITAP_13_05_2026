let a: number, b:number;


// phép cộng
function add(a:number | string, b:number | string) {
    // chuyển kiểu dữ liệu chuỗi thành số trước
    const numA = Number(a);
    const numB = Number(b);

    // check
    if(isNaN(numA) || isNaN(numB)){
        console.log(`dữ liệu không hợp lệ`);
        return;
    }

    return numA + numB;

}

// phép trừ
function minus(a:number | string, b:number | string) {

    const numA = Number(a);
    const numB= Number(b);

    // kiểm

    if(isNaN(numA) ||isNaN(numB)){
        console.log(`dữ liệu không hợp lệ`);
        return;
    }

    return numA - numB;

}


// phép nhân
function multiplication(a:number | string, b:number | string) {

    const numA = Number(a);
    const numB= Number(b);

    // kiểm

    if(isNaN(numA) ||isNaN(numB)){
        console.log(`dữ liệu không hợp lệ`);
        return;
    }

    return numA * numB;

}


// phép chia
function division(a:number | string, b:number | string) {

    const numA = Number(a);
    const numB= Number(b);

    // kiểm

    if(isNaN(numA) ||isNaN(numB)){
        console.log(`dữ liệu không hợp lệ`);
        return;
    }

    return numA / numB;

}