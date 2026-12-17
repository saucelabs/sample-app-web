import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{k as n,n as r}from"./iframe-BiJjgjbK.js";import{n as i,r as a,t as o}from"./InputError-BIrw0SUT.js";var s,c,l,u,d,f,p,m;function h(){return(h=t((()=>{s=e(n()),a(),c=r(),l={title:`SwagLabs/Form/Input`,component:i,argTypes:{value:{control:{disable:!0}}}},u=e=>{let[t,n]=s.useState(e.value??``);return c.jsxs(c.Fragment,{children:[c.jsx(i,{onChange:e=>n(e.target.value),value:t,...e}),c.jsxs(`p`,{children:[`Your typed `,c.jsxs(`strong`,{children:[`"`,t,`"`]}),`.`]})]})},d=u.bind({}),d.args={isError:!1,placeholder:`Placeholder`},f=u.bind({}),f.args={isError:!0,placeholder:`Placeholder`,value:`This is the value`},p=u.bind({}),p.args={isError:!1,type:o.PASSWORD,placeholder:`Type you password here`,value:`SecurePassword123!`},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <>
      <InputError onChange={evt => setValue(evt.target.value)} value={value} {...args} />
      <p>
        Your typed <strong>"{value}"</strong>.
      </p>
    </>;
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <>
      <InputError onChange={evt => setValue(evt.target.value)} value={value} {...args} />
      <p>
        Your typed <strong>"{value}"</strong>.
      </p>
    </>;
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <>
      <InputError onChange={evt => setValue(evt.target.value)} value={value} {...args} />
      <p>
        Your typed <strong>"{value}"</strong>.
      </p>
    </>;
}`,...p.parameters?.docs?.source}}},m=[`Input`,`ErrorInput`,`Secure`]})))()}h();export{f as ErrorInput,d as Input,p as Secure,m as __namedExportsOrder,l as default};