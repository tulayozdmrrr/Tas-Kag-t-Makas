function tasKagitMakas(kullaniciSecimi) {
  const rastgeleSayi = Math.floor(Math.random() * 3);
  let bilgisayar = '';
  if (rastgeleSayi === 0) {
    bilgisayar = 'taş';
  } else if (rastgeleSayi === 1) {
    bilgisayar = 'kağıt';
  } else {
    bilgisayar = 'makas';
  }
  let sonuc = '';
  if (kullaniciSecimi === bilgisayar) {
    sonuc = 'Beraberlik!';
  } else if (
    (kullaniciSecimi === 'taş' && bilgisayar === 'makas') ||
    (kullaniciSecimi === 'kağıt' && bilgisayar === 'taş') ||
    (kullaniciSecimi === 'makas' && bilgisayar === 'kağıt')
  ) {
    sonuc = 'Kazandın!';
  } else {
    sonuc = 'Kaybettin!';
  }
  return `Senin seçimin: ${kullaniciSecimi}. Bilgisayarın seçimi: ${bilgisayar}. ${sonuc}`;
}
module.exports = tasKagitMakas;
