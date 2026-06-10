const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(express.json());

const sequelize = new Sequelize('practicedb', 'postgres', 'ashvini', {
    host: 'localhost',
    port: 5432,
    dialect: 'postgres',
    logging: false,
});

const Demo = sequelize.define(
    'Demo',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        tableName: 'demotable',
        timestamps: false,
        freezeTableName: true,
    }
);

app.get('/status', (req, res) => {
    res.json({
        status: 'ok',
        service: 'api_postgresql_connect',
        time: new Date().toISOString(),
    });
});

app.post('/postData', async (req, res) => {
    try {
        const { name, id } = req.body;

        await Demo.create({ name, id });
        res.send('Data inserted successfully');
    } catch (err) {
        res.send(err);
    }
});

app.get('/fetchData', async (req, res) => {
    try {
        const rows = await Demo.findAll({ raw: true });
        res.send(rows);
    } catch (err) {
        res.send(err);
    }
});

app.get('/fetchDataById/:id', async (req, res) => {
    try {
        const rows = await Demo.findAll({
            where: { id: req.params.id },
            raw: true,
        });

        res.send(rows);
    } catch (err) {
        res.send(err);
    }
});

app.put('/updateData/:id', async (req, res) => {
    try {
        await Demo.update(
            { name: req.body.name },
            { where: { id: req.params.id } }
        );

        res.send('Data updated successfully');
    } catch (err) {
        res.send(err);
    }
});

app.delete('/deleteData/:id', async (req, res) => {
    try {
        await Demo.destroy({
            where: { id: req.params.id },
        });

        res.send('Data deleted successfully');
    } catch (err) {
        res.send(err);
    }
});

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('Connected to DB');

        app.listen(9000, () => {
            console.log('Server is running on port 9000');
        });
    } catch (err) {
        console.error('Unable to connect to DB:', err);
    }
}

startServer();
