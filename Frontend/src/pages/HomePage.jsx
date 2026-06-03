import React,{useState, useEffect} from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ProfileCard } from '../components/ProfileCard';
import { LogoutCard } from '../components/LogoutCard';
import { UserCard } from '../components/UserCard';
import { ChatContainer } from '../components/ChatContainer';
import { getAllUsers } from '../api/authApi';
import { Search } from 'lucide-react'

export const HomePage = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [searchText, setSearchText] = useState('');
    const navigate = useNavigate();
    const { userId } = useParams();

    const fetchUsers = async () => {
        try{
            const response = await getAllUsers();
            if(response.data.success){
                setUsers(response.data.users);
            }
        }catch(err){
            console.log("Error fetching users", err);
        }
    }
    React.useEffect(()=>{
        fetchUsers();
    },[])

    useEffect(() => {
        if (!userId) {
            setSelectedUser(null);
            return;
        }
        const user = users.find((u) => u._id === userId);
        setSelectedUser(user || null);
    }, [userId, users]);

    const filteredUsers = users.filter((user) =>
        user.fullname?.toLowerCase().includes(searchText.toLowerCase())
    );

    const handleSelectUser = async (user) => {
        navigate(`/chat/${user._id}`);
        setSelectedUser(user);
    };

  return (
    <div className='bg-gray-200 h-screen w-screen flex'>
        <div className='flex flex-col gap-3 flex-1 relative'>
            <ProfileCard />
            <div className='p-2 relative'>
                <Search className='h-5 w-5 text-gray-600 absolute left-4 top-1/2 -translate-y-1/2' />
                <input type="text" 
                    className='w-full p-2 pl-10 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'
                    placeholder='Search Friends...' 
                    value={searchText}
                    onChange={(e)=>setSearchText(e.target.value)}
                    />
            </div>
            <div className='flex flex-col justify-between gap-3 flex-1 overflow-hidden'>
                <div className='flex flex-col gap-1 mt-4 overflow-y-auto pl-1 pr-1'>
                    {filteredUsers.map((user) => (
                        <UserCard
                        key={user._id}
                        user={user}
                        onClick={handleSelectUser}
                        isSelected={selectedUser?._id === user._id}
                        />
                    ))}
                </div>
                <div className='p-2  '>
                    <LogoutCard />
                </div>
            </div>
        </div>
        <div className='w-full flex-3'>
            <ChatContainer selectedUser={selectedUser} />
        </div>
    </div>
  )
}
