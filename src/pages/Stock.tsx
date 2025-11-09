import {useState} from 'react';
import {useOrderStore} from '../store/orderStore';
export default function Stock(){
    const inventory = useOrderStore((state) => state.inventory);
    const updateInventory = useOrderStore((state) => state.updateInventory);
    const initialInput = inventory.map(() => 0);
    const [inputValues, setInputValues] = useState<number[]>(initialInput);
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        // 입력은 문자열이지만, 숫자로 변환하여 저장합니다.
        const value = Number(e.target.value); 
        setInputValues(currentInputs => 
            currentInputs.map((val, i) => i === index ? value : val)
        );
    };
    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        // 1. 입고할 항목들만 담은 배열을 만듭니다.
        const itemsToUpdate: InventoryItem[] = inventory.map((item, index) => ({
            name: item.name,
            // inputValues는 사용자가 입력한 '추가할' 수량입니다.
            num: inputValues[index], 
        }));

        // 2. Zustand 액션을 호출하여 재고를 업데이트합니다 (입고).
        updateInventory(itemsToUpdate);

        // 3. 입력 필드를 초기화합니다.
        setInputValues(initialInput);
    };

    return(
        <>
            <h1>재고</h1>
            <form onSubmit={handleSubmit}>
            <ul className='stockgrid'>
                {inventory.map((item, index)=>(<li key={item.name} className='item'>
                    <label className='item s'>{item.name}</label> 
                    <label className='item s'>현재: {item.num}</label> 
                        <label className='item s'>예정: 0</label> 
                        <label className='item'><input type='number' name={item.name} value={inputValues[index]} onChange={(e)=> handleInputChange(e, index)}/></label> 
                        <label className='item s'>총: {item.num+inputValues[index]}</label></li>))}
            </ul>
            <button type='submit'>summit</button></form>
        </>
    );
}