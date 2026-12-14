
function sum(a, b) {
    return a + b;
}

test("sum add two numbers", () => {
    expect(sum(2,3)).toBe(5);
})