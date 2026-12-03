Results table in mono — status, file, class, number.
```jsx
<StatusTable columns={['status','file','top-1 class','conf.']} widths="64px minmax(0,1fr) 140px 90px"
  rows={[{cells:['PASS','dfafedcb9d84c6a0.jpg','lawn mower','20.1012']},{cells:['FAIL','320c9ee5ddc550bc.jpg','schipperke','8.2832'],fail:true,note:'keeshond #9'}]} />
```