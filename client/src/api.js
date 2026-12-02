async function call(path, method = 'GET', body) {
    const url = `${import.meta.env.VITE_API_URL}/${path}`;

    const options = {
        method: method,
    };

    if (method === 'POST' || method === 'PATCH') {
        if (!body) {
            throw new Error('Body Error: No Body Found');
        }

        options.body = JSON.stringify(body);
        options.headers = { 'Content-Type': 'application/json' };
    }

    let res;
    try {
        res = await fetch(url, options);
    } catch (error) {
        throw new Error('Server Error: Cannot Reach the Server');
    }

    const data = await res.json();

    if (res.ok === false) {
        throw new Error(data.error);
    }

    return data;
}

// POST: {groupName, members}
export async function createGroup(groupName, members) {
    const data = await call('groups', 'POST', { groupName, members });
    return data;
}

// GET: groupId
export async function getGroup(groupId) {
    const data = await call(`groups/${groupId}`, 'GET');
    return data;
}

// GET: groupId
export async function getExpenses(groupId) {
    const data = await call(`groups/${groupId}/expenses`, 'GET');
    return data;
}

// POST: {paidBy, amountPaise, description, date}
export async function addExpense(
    groupId,
    { paidBy, amountPaise, description= undefined, date= undefined },
) {
    const res = await call(`groups/${groupId}/expenses`, 'POST', {
        paidBy,
        amountPaise,
        description,
        date,
    });

    return res;
}

// PATCH: {updates only the sent fields}
export async function updateExpense(
    groupId,
    expenseId,
    { paidBy, amountPaise, description, date },
) {
    const body = {
        paidBy: paidBy,
        amountPaise: amountPaise,
        description: description,
        date: date,
    };
    const data = await call(
        `groups/${groupId}/expenses/${expenseId}`,
        'PATCH',
        body,
    );
    return data;
}

// DELETE: groupId, expenseId
export async function deleteExpense(groupId, expenseId) {
    const data = await call(
        `groups/${groupId}/expenses/${expenseId}`,
        'DELETE',
    );
    return data;
}

// GET groupId
export async function getBalances(groupId) {
    const data = await call(`groups/${groupId}/balances`, 'GET');
    return data;
}
