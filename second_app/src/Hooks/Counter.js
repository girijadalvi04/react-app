import React,{useMemo,useReducer,useCallback,useLayoutEffect,useDebugValue,useRef,forwardRef,useImperativeHandle} from 'react'

// reducer func- wch will hold state value 
const reducer = (state,action)=>{
switch(action.type){
    case 'Increment':
        return {count:state.count+1};
        break;
        case 'Decrement':
        return {count:state.count-1};
        break;
        default : 
        return state;
}
}

// child component
const ChildComponent = forwardRef(({onButtonClick},ref)=>{
    const handleClick = useCallback(()=>{
        onButtonClick('button clicked in child component')
    },[onButtonClick])


    useImperativeHandle(ref,()=>({
        triggerButtonClick : handleClick, 
    }),[handleClick]) 

    return(
<button onClick={handleClick}>click here</button>
    )
})
// parent comp 
const Counter=()=>{
    const [state,dispatch]= useReducer(reducer,{count:0})
    const memosizevalue = useMemo(()=>{
       return state.count% 2===0? 
       'even' : 'odd'
    },[state.count]);

    const increment = useCallback(()=>{
        dispatch ({type:'Increment'})
    },[]);
    const decrement = useCallback(()=>{
        dispatch ({type:'Decrement'})
    },[]);


    const countRef=useRef(state.count)
    useLayoutEffect(()=>{
        countRef.current = state.count
    },[state.count]) 

    useDebugValue(countRef.current);
    const childComponentRef = useRef();


    return(
        <div>

            <h1>Count:{state.count}</h1>
            <p>count is : {memosizevalue}</p>
            <button onClick={increment}>increment</button><br></br>
            <button onClick={decrement}>decrement</button><br></br>
            <ChildComponent ref={childComponentRef} onButtonClick={(message)=>console.log(message)} />
            <button onClick={()=>childComponentRef.current.triggerButtonClick()}>trigger button method</button>
        </div>
    )
}
export default Counter;