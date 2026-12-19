import './scss/styles.scss';

import { apiProducts } from './utils/data';
import { Products } from './components/models/Products';
import { Basket } from './components/models/Basket';
import { Buyer } from './components/models/Buyer';
import { Api } from './components/base/Api';
import { LarekApi } from './components/models/LarekApi';
import { API_URL } from './utils/constants';

const productsModel = new Products();

productsModel.setItems(apiProducts.items);

console.log('Массив товаров из каталога: ', productsModel.getItems());

const firstItem = productsModel.getItems()[0];

if (firstItem) {
  console.log('Каталог: товар по ID', productsModel.getItemById(firstItem.id));

  productsModel.setSelectedItem(firstItem);

  console.log('Каталог: выбранный товар', productsModel.getSelectedItem());
}

const basket = new Basket();

if (firstItem) {
  basket.addItem(firstItem);

  console.log('Корзина: товары', basket.getItems());
  console.log(
    'Корзина: проверка наличия товара',
    basket.hasItem(firstItem.id),
  );
  console.log('Корзина: количество товаров', basket.getCount());

  console.log('Корзина: общая стоимость', basket.getTotal());

  basket.addItem(firstItem);

  console.log(
    'Корзина: количество после повторного добавления',
    basket.getCount(),
  );

  basket.removeItem(firstItem);

  console.log('Корзина: после удаления товара', basket.getItems());
}

if (firstItem) {
  basket.addItem(firstItem);
}

basket.clear();

console.log('Корзина: после очистки', basket.getItems());

const buyer = new Buyer();

console.log('Покупатель: исходные данные', buyer.getBuyer());

console.log('Покупатель: ошибки валидации', buyer.validateBuyer());

buyer.setBuyer({
  payment: 'card',
  address: 'г. Москва, ул. Ленина, д. 1',
});

console.log('Покупатель: после сохранения оплаты и адреса', buyer.getBuyer());

buyer.setBuyer({
  email: 'example@mail.ru',
  phone: '+79123456789',
});

console.log('Покупатель: все данные', buyer.getBuyer());

console.log('Покупатель: проверка заполненных данных', buyer.validateBuyer());

buyer.clear();

console.log('Покупатель: после очистки', buyer.getBuyer());

console.log('Покупатель: ошибки после очистки', buyer.validateBuyer());

const api = new Api(API_URL);
const larekApi = new LarekApi(api);

larekApi.getProducts().then((data) => {
  productsModel.setItems(data.items);

  console.log('Каталог товаров, полученный с сервера: ',
    productsModel.getItems()
  );
})
.catch((error:unknown) => {
  console.log('Ошибка при получении каталога: ', error);
});