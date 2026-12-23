export default function Icon({ name, size = 18 }: { name: 'up' | 'mail' | 'close' | 'copy'; size?: number }) {
  const paths = {
    up: 'M6 18 18 6M7 6h11v11',
    mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
    close: 'm6 6 12 12M18 6 6 18',
    copy: 'M8 8h12v12H8zM4 16V4h12',
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
