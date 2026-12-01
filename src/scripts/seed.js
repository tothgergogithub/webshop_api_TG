const bcrypt = require('bcrypt');
const config = require('../config');
const sequelize = require('../db/sequelize');
const { User, Product, Customer } = require('../models');

const users = require('../../seed-data/users.json');
const products = require('../../seed-data/products.json');
const customers = require('../../seed-data/customers.json');

(async () => {
    await sequelize.sync();

    let newUsers = 0, newProducts = 0, newCustomers = 0;

    for (const u of users) {
        const hash = await bcrypt.hash(u.password, config.bcryptRounds);
        const [, created] = await User.findOrCreate({
            where: { email: u.email },
            defaults: { ...u, password: hash }
        });
        if (created) newUsers++;
    }

    for (const p of products) {
        const [, created] = await Product.findOrCreate({
            where: { name: p.name },
            defaults: p
        });
        if (created) newProducts++;
    }

    for (const c of customers) {
        const [, created] = await Customer.findOrCreate({
            where: { email: c.email },
            defaults: c
        });
        if (created) newCustomers++;
    }

    console.log(`Új sorok: users=${newUsers}, products=${newProducts}, customers=${newCustomers}`);

    await sequelize.close();
})();