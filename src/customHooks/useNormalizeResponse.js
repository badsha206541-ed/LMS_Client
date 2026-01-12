const useNormalizeResponse = (response)=>{
    return Array.isArray(response) ? response : [];
}


export {useNormalizeResponse};