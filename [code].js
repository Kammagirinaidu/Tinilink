import { query } from '../lib/db';

export async function getServerSideProps({ params, res }) {
  const code = params.code;
  // fetch target
  const result = await query('SELECT target_url FROM links WHERE code = $1', [code]);
  if (result.rowCount === 0) {
    res.statusCode = 404;
    return { props: { notFound: true } };
  }
  const target = result.rows[0].target_url;
  // increment clicks and last_clicked (do not wait)
  query('UPDATE links SET clicks = clicks + 1, last_clicked = now() WHERE code = $1', [code]).catch((e) => console.error(e));

  // perform server-side redirect
  return {
    redirect: {
      destination: target,
      permanent: false,
    },
  };
}

export default function RedirectPage() {
  return null;
}
