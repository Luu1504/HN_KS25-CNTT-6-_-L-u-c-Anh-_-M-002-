let movies = [
    { id: 1, name: "Lật Mặt 7", time: "18:30", price: 120000 },
    { id: 2, name: "Mai", time: "20:00", price: 150000 },
    { id: 3, name: "Doraemon", time: "09:00", price: 80000 }
];

function checkTimeFormat(time) {
    let parts = time.split(":");
    if (parts.length !== 2) return false;
    let hh = parseInt(parts[0]);
    let mm = parseInt(parts[1]);
    return (hh >= 0 && hh < 24 && mm >= 0 && mm < 60);
}

let active = true;
while (active) {
    let choice = prompt(`--- HỆ THỐNG QUẢN LÝ VÉ --- 
        1. Xem danh sách phim 
        2. Thêm phim
        3. Xóa phim
        4. Cập nhật phim 
        5. Tìm kiếm phim 
        6. Lọc phim theo giờ 
        7. Tính tổng tiền 
        8. Sắp xếp phim theo giá 
        9. Tìm theo khoảng giá
        0. Thoát chương trình`);


    switch (choice) {
        case "1":
            console.log("--- DANH SÁCH PHIM HIỆN TẠI ---");
            for (let i = 0; i < movies.length; i++) {
                let m = movies[i];
                console.log(`ID: ${m.id} - Tên: ${m.name} - Giờ: ${m.time} - Giá: ${m.price}`);
            }
            break;

        case "2":
            let id = parseInt(prompt("Nhập ID phim:"));
            let idExists = false;
            for (let i = 0; i < movies.length; i++) {
                if (movies[i].id === id) {
                    idExists = true;
                    break;
                }
            }
            if (idExists) {
                console.log("ID phim đã tồn tại, vui lòng chọn ID khác.");
                break;
            }

            let name = prompt("Nhập tên phim:");
            let nameExists = false;
            for (let i = 0; i < movies.length; i++) {
                if (movies[i].name.toLowerCase() === name.toLowerCase()) {
                    nameExists = true;
                    break;
                }
            }
            if (nameExists) {
                console.log("Tên phim đã có trong hệ thống.");
                break;
            }

            let price = Number(prompt("Nhập giá vé:"));
            if (isNaN(price) || price <= 0) {
                console.log("Giá vé phải là số và lớn hơn 0.");
                break;
            }

            let time = prompt("Nhập thời gian chiếu (hh:mm):");
            if (!checkTimeFormat(time)) {
                console.log("Thời gian chiếu không hợp lệ. Định dạng là 'hh:mm'.");
                break;
            }

            movies.push({ id: id, name: name, time: time, price: price });
            console.log(`Đã thêm phim: ${name}`);
            break;

        case "3":
            let delName = prompt("Nhập tên phim muốn xóa:");
            let delId = -1;
            for (let i = 0; i < movies.length; i++) {
                if (movies[i].name.toLowerCase() === delName.toLowerCase()) {
                    delId = i;
                    break;
                }
            }
            if (delId === -1) {
                console.log("Tên phim không tồn tại.");
            } else {
                if (confirm(`Bạn có chắc chắn muốn xóa phim: ${delName} ?`)) {
                    movies.splice(delId, 1);
                    console.log("Xóa phim thành công!");
                }
            }
            break;

        case "4":
            let upName = prompt("Nhập tên phim cần cập nhật:");
            let upMovie = null;
            for (let i = 0; i < movies.length; i++) {
                if (movies[i].name.toLowerCase() === upName.toLowerCase()) {
                    upMovie = movies[i];
                    break;
                }
            }
            if (!upMovie) {
                console.log("Tên phim không tồn tại!");
            } else {
                let newPrice = Number(prompt("Nhập giá vé mới:"));
                let newTime = prompt("Nhập thời gian mới (hh:mm):");
                if (isNaN(newPrice) || newPrice <= 0 || !checkTimeFormat(newTime)) {
                    console.log("Dữ liệu mới không hợp lệ!");
                } else {
                    upMovie.price = newPrice;
                    upMovie.time = newTime;
                    console.log(`Đã cập nhật phim: ${upName}`);
                }
            }
            break;

        case "5":

            break;

        case "6":

            break;

        case "7":
            let total = 0;
            for (let i = 0; i < movies.length; i++) {
                total += movies[i].price;
            }
            console.log("Tổng số tiền của vé phim hiện tại là: " + total + " VND");
            break;

        case "8":
            let sortType = prompt("1. Sắp xếp giá tăng dần\n2. Sắp xếp giá giảm dần");

            if (sortType === "1") {
                movies.sort((a, b) => a.price - b.price);
            } else {
                movies.sort((a, b) => b.price - a.price);
            }
            console.log("Đã sắp xếp xong danh sách phim.");
            break;

        case "9":

            break;


        case "10":

            break;

        case "0":
            console.log("Chương trình kết thúc.");
            active = false;
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }
}