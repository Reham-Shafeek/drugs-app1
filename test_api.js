const http = require('http');

function makeRequest(path, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(body) });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', (e) => reject(e));

        if (data) {
            req.write(JSON.stringify(data));
        }
        req.end();
    });
}

async function runTests() {
    console.log('Starting API Tests...');
    try {
        // 1. GET /api/drugs
        console.log('\nTesting GET /api/drugs...');
        const getRes = await makeRequest('/api/drugs');
        console.log('Status:', getRes.status);
        console.log('Data:', getRes.data.length, 'drugs found');

        // 2. POST /api/drugs
        console.log('\nTesting POST /api/drugs...');
        const newDrug = {
            name: "Test Drug",
            price: 10.0,
            description: "A test drug",
            image: "http://test.com/img.jpg"
        };
        const postRes = await makeRequest('/api/drugs', 'POST', newDrug);
        console.log('Status:', postRes.status);
        console.log('Data:', postRes.data);
        const newId = postRes.data.id;

        // 3. DELETE /api/drugs/:id
        if (newId) {
            console.log(`\nTesting DELETE /api/drugs/${newId}...`);
            const delRes = await makeRequest(`/api/drugs/${newId}`, 'DELETE');
            console.log('Status:', delRes.status);
            console.log('Data:', delRes.data);
        }

        // 4. POST /api/login (Success)
        console.log('\nTesting POST /api/login (Success)...');
        const loginSuccessRes = await makeRequest('/api/login', 'POST', {
            email: "admin@test.com",
            password: "123456"
        });
        console.log('Status:', loginSuccessRes.status);
        console.log('Data:', loginSuccessRes.data);

        // 5. POST /api/login (Failure)
        console.log('\nTesting POST /api/login (Failure)...');
        const loginFailRes = await makeRequest('/api/login', 'POST', {
            email: "admin@test.com",
            password: "wrongpassword"
        });
        console.log('Status:', loginFailRes.status);
        console.log('Data:', loginFailRes.data);

    } catch (error) {
        console.error('Test failed:', error);
    }
}

// Wait for server to start
setTimeout(runTests, 2000);
