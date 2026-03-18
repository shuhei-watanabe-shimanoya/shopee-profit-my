function onOpen(e) {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu('メニュー')
    .addItem('データ入力', 'my_2024')
    .addItem('コスト算出用集計', 'setFormulasAndFormat')
    .addToUi();
}



function my_2024() {
  shopee.my_2024();
}

function setFormulasAndFormat() {
  shopee.setFormulasAndFormat(); 
}
