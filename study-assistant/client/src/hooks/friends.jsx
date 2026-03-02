import { useState } from "react"

import api from "../services/api"



export default function useFriends(currentUser){

    const [friends,setFriends]=useState([])

    const [friend,setFriend]=useState([])

    const [search,setSearch]=useState("")

    const handleSearch = (e) => {
        const value = e.target.value
        setSearch(value)
        if(value===""){
            getFriends(currentUser)
        }
    }

    const getFriends = async (userName) => {
        if (!userName) return;
        try {
            const list = await api.get(`/friend/getFriends/${userName}`)
            setFriends(list.data)
        } catch (err) {
            alert( err)
        }
    }
    const getFriend = async (id) => {
        if (!currentUser) return;
        try {
            const list = await api.get(`/friend/getFriend/${id}`)
            setFriend(list.data)
        } catch (err) {
            alert( err)
        }
    }

    const addFriend=async(userName2)=>{

        try{

            await api.post("/friend/addFriend",{
            userName1:currentUser,
            userName2:userName2
        })

        getFriends(currentUser)

        }catch(err){
            alert(err)
        }

    }

    const respondToRequest=async(id,accepted,userName1,userName2)=>{

        try{

            await api.put("/friend/respondFriendRequest",{
                id,
                accepted,
                userName1,
                userName2

            })

            getFriends(currentUser)

        }catch(err){

            alert(err)

        }

    }

    const searchFriend=async()=>{

        try{

            const user=await api.get(`/friend/searchFriend?userName=${search}&currentUser=${currentUser}`)

            setFriends(user.data)
            console.log(user.data)

        }catch(err){

            alert(err)

        }

    }

    const removeFriend=async(id)=>{

        try{

            await api.delete(`/friend/removeFriend/${id}`)

            getFriends(currentUser)

        }catch(err){

            alert(err)

        }

    }

    const resendRequest=async(id,userName2)=>{

        await removeFriend(id)

        await addFriend(userName2)

    }



    return { friend,friends, getFriends, addFriend, respondToRequest, handleSearch, removeFriend, resendRequest,searchFriend,getFriend }

}
