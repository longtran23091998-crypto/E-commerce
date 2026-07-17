class Order {
    #orderId;
    #items;
    #discountRate;

    constructor(orderId, discountRate = 0) {
        this.#orderId = orderId;
        this.#items = []; // Khởi tạo mảng rỗng ban đầu

        if (discountRate < 0 || discountRate > 1) {
            throw new Error("Tỷ lệ giảm giá phải nằm trong khoảng từ 0 đến 1 (0% - 100%)");
        }
        this.#discountRate = discountRate;
    }

    // Thêm sản phẩm vào đơn hàng
    addItem(name, price, quantity) {
        // Tiền điều kiện (Pre-condition Check)
        if (!name || typeof name !== 'string') {
            throw new Error("Tên sản phẩm không hợp lệ!");
        }
        if (typeof price !== 'number' || price <= 0) {
            throw new Error("Đơn giá phải là số lớn hơn 0!");
        }
        if (typeof quantity !== 'number' || quantity <= 0) {
            throw new Error("Số lượng phải là số lớn hơn 0!");
        }

        this.#items.push({ name, price, quantity });
    }

    // 1. Tính tổng phụ (Subtotal) - 小計 (Shōkei)
    getSubtotal() {
        return this.#items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    }

    // 2. Tính số tiền thuế VAT (Ví dụ: 10% trên số tiền sau giảm giá) - 税金 (Zeikin)
    getTaxAmount() {
        const subtotal = this.getSubtotal();
        const discountAmount = subtotal * this.#discountRate;
        const taxableAmount = subtotal - discountAmount;
        return taxableAmount * 0.1; // Thuế suất 10%
    }

    // 3. Tính tổng tiền cuối cùng khách phải trả - 合計 (Gōkei)
    getFinalTotal() {
        const subtotal = this.getSubtotal();
        const discountAmount = subtotal * this.#discountRate;
        const tax = this.getTaxAmount();

        return subtotal - discountAmount + tax;
    }

    // Getter xem mã giảm giá hiện tại
    getDiscountRate() {
        return this.#discountRate;
    }
}