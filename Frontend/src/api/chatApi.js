import api from './'


export const createChat = async (data) => {
    const response = await api.post("/chats", {
        title: data
    });
    return response.data
}

export const getChats = async () =>{
    const response = await api.get("/chats")
    return response.data
}



