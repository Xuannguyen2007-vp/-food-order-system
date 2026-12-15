const test = require('node:test');
const assert = require('node:assert/strict');
const { addFood } = require('../js/food.js');
// Kiểm thử thêm món ăn hợp lệ
test('Thêm món ăn với thông tin đầy đủ', () => {
    const foods = [];
    const result = addFood(foods, {
        name: 'Phở bò',
        price: 45000,
        description: 'Phở bò truyền thống'
    });
    assert.equal(result.length, 1);
    assert.equal(result[0].name, 'Phở bò');
    assert.equal(result[0].price, 45000);
});

