import {useState} from 'react';
interface coupon{code: string, name: string, type: string, value: number, validuntil: Date}
export default function Coupon(){
    const [code, setCode]=(useState(''));
    const [name, setName]=(useState(''));
    const [type, setType]=(useState(''));
    const [value, setValue]=(useState(''));
    const [validuntil, setValiduntil]=(useState(''));
    
    const [couponlist, setCouponlist]=useState<coupon[]>([]);
    const addCouponlist=(newcoupon: coupon)=>{setCouponlist((couponlist)=>[...couponlist, newcoupon]);};
    
    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const newCoupon: coupon={code: code, name: name, type: type, value: Number(value), validuntil: new Date(validuntil)}
        addCouponlist(newCoupon);
        setCode('');
        setName('');
        setType('');
        setValue('');
        setValiduntil('');
        };
    return(
        <>
        <h1>쿠폰 어쩌고 뜰 예정</h1> 
        <form onSubmit={handleSubmit}>
                <input type='text' placeholder='code' name='code' value={code} onChange={(e)=>setCode(e.target.value)}/>
                <input type='text' placeholder='name' name='name' value={name} onChange={(e)=>setName(e.target.value)}/>
                <input type='text' placeholder='type' name='type' value={type} onChange={(e)=>setType(e.target.value)}/>
                <input type='number' placeholder='value' name='value' value={value} onChange={(e)=>setValue(e.target.value)}/>
                <input type='date' placeholder='validuntil' name='validuntil' value={validuntil} onChange={(e)=>setValiduntil(e.target.value)}/>
                <button type='submit'>발행</button>
        </form>
        <ul>
            {couponlist.length=== 0 &&
            <li className='item'>
                <p>There are no registered tasks</p>
            </li>
            }
            {couponlist.length > 0 &&
            couponlist.map((couponlist, index) => (
            <li key={index} className='item'>
                {couponlist.code} / {couponlist.name} / {couponlist.type} / {couponlist.value} / {couponlist.validuntil.toLocaleDateString('ko-KR')}
            </li>))
        }
        </ul>
        
        </>
    )
}