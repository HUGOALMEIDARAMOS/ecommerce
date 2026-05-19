export type User ={
    id: string;
    name: string;
    email: string;  
    imageUrl: string;
}

export type SingUpParams = {
     name: string;
    email: string;  
    password: string;
    checkout?: Boolean;
    dialogId: string;
}

export type SignInParams = Omit<SingUpParams, 'name'>;