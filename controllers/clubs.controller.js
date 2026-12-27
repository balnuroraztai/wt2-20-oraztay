
const service = require('../services/clubs.service');

const meetingDays = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
];

const clubSchema = {
    name: {
        type: 'string',
        required: true,
        min: 2,
        max: 100
    },
    category: {
        type: 'enum',
        required: true,
        values: service.categories
    },
    description: {
        type: 'string',
        required: true,
        min: 5,
        max: 500
    },
    meetingDay: {
        type: 'enum',
        required: true,
        values: meetingDays
    },
    room: {
        type: 'string',
        required: true,
        min: 1,
        max: 50
    },
    maxMembers: {
        type: 'integer',
        required: true,
        min: 1,
        max: 500
    }
};

async function list(req, res) {
    const clubs = await service.findAll(req.query);

    if (req.baseUrl === '/api/clubs') {
        return res.json(clubs);
    }

    res.render('clubs/list', {
        title: 'Student Clubs',
        clubs,
        categories: service.categories,
        query: req.query,
        message: req.query.msg || ''
    });
}

function show(req, res) {
    if (req.baseUrl === '/api/clubs') {
        return res.json(req.item);
    }

    res.render('clubs/show', {
        title: req.item.name,
        club: req.item,
        message: req.query.msg || ''
    });
}

function prepareCreate(req, res, next) {
    req.formView = {
        title: 'Create Club',
        action: '/clubs',
        categories: service.categories,
        meetingDays
    };

    next();
}

function prepareEdit(req, res, next) {
    req.formView = {
        title: 'Edit Club',
        action: `/clubs/${req.item.id}`,
        categories: service.categories,
        meetingDays
    };

    next();
}

function newForm(req, res) {
    res.render('clubs/form', {
        ...req.formView,
        club: {},
        errors: {},
        message: ''
    });
}

function editForm(req, res) {
    res.render('clubs/form', {
        ...req.formView,
        club: req.item,
        errors: {},
        message: ''
    });
}

async function create(req, res) {
    const club = await service.create(req.validatedBody);

    if (req.baseUrl === '/api/clubs') {
        return res.status(201).json(club);
    }

    res.redirect(303, `/clubs/${club.id}?msg=created`);
}

async function update(req, res) {
    const club = await service.update(
        req.params.id,
        req.validatedBody
    );

    if (req.baseUrl === '/api/clubs') {
        return res.status(200).json(club);
    }

    res.redirect(303, `/clubs/${club.id}?msg=updated`);
}

async function remove(req, res) {
    await service.remove(req.params.id);

    if (req.baseUrl === '/api/clubs') {
        return res.status(204).end();
    }

    res.redirect(303, '/clubs?msg=deleted');
}

module.exports = {
    clubSchema,
    list,
    show,
    prepareCreate,
    prepareEdit,
    newForm,
    editForm,
    create,
    update,
    remove
};
