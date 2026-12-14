import { Card } from '@/components';
import { PostLike } from '@/components/Liked/PostLike';
import styles from './page.module.css';

interface Post {
  id: number;
  title: string;
  body: string;
}

export default async function Home() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    cache: 'force-cache',
  });

  if (!res.ok) throw new Error('Не удалось загрузить посты');

  const posts: Post[] = await res.json();

  return (
    <div className={styles['list']}>
      {posts.map((post) => (
        <Card
          key={post.id}
          id={String(post.id)}
          img="/mini.jpg"
          category="Front-end"
          when="1 месяц назад"
          like={5}
          title={post.title}
          descr={post.body}
          time="3 минуты"
          href="/"
        />
      ))}

      <PostLike />
    </div>
  );
}
