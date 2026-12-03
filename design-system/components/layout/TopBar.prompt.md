Header bar — a shell prompt (`$ xxd dev.lwlx.xyz`) with meta and outbound links on the 6-column grid.
```jsx
<TopBar items={[{label:'CH / ZRH'},{label:'v2.0.0'},{label:'github ↗',href:'https://github.com/Lawlez'},{label:'twitter ↗'}]} />
<TopBar offset="0x0014" path="/blog/privat1" items={[{label:'← index'},{label:'github ↗'},{label:'twitter ↗'}]} />
```
Outbound links carry a trailing `↗`; back links a leading `←`.