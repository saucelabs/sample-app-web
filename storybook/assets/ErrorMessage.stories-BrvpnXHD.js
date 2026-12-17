import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{k as n,n as r}from"./iframe-BiJjgjbK.js";import{n as i,t as a}from"./ErrorMessage-ajVa1me-.js";var o,s,c,l,u,d;function f(){return(f=t((()=>{o=e(n()),i(),s=r(),c={title:`SwagLabs/Form/ErrorMessage`,component:a},l=e=>{let[t,n]=o.useState(0);return s.jsxs(s.Fragment,{children:[s.jsx(a,{...e,onClick:()=>n(t+1)}),s.jsxs(`p`,{children:[`You clicked `,s.jsx(`strong`,{children:t}),` times.`]})]})},u=l.bind({}),u.args={isError:!0,errorMessage:`This is an error message`,onClick:()=>console.log(`clicked`)},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(0);
  return <>
      <ErrorMessage {...args} onClick={() => setValue(value + 1)} />
      <p>
        You clicked <strong>{value}</strong> times.
      </p>
    </>;
}`,...u.parameters?.docs?.source}}},d=[`Error`]})))()}f();export{u as Error,d as __namedExportsOrder,c as default};