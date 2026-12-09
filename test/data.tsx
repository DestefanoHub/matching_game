type Tester = {
    ID: string,
    username: string,
    password?: string,
    JWT: string
}

export const tester1: Tester = {
    ID: '1234abcd',
    username: 'tester1',
    password: 'Password1234!',
    JWT: 'avalidjwt'
};

export const newTester: Tester = {
    ID: '5678efgh',
    username: 'tester0',
    password: 'Password1234!',
    JWT: 'avalidjwt'
};

export const deleteTester: Tester = {
    ID: '9012ijkl',
    username: 'delete',
    password: 'Password1234!',
    JWT: 'DELETEME'
};

export const invalidTester: Tester = {
    ID: '3456mnop',
    username: 'invalid',
    password: 'Password1234!',
    JWT: 'INVALID'
};

export function getTesterWithoutPassword(testerObj: Tester): Tester {
    const { password, ...testerWithoutPassword } = testerObj;

    return testerWithoutPassword;
}