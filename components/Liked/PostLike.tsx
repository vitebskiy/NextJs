'use client';

import { useState } from 'react';
import { Liked } from './Liked';

export function PostLike() {
  const [isLiked, setIsLiked] = useState(false);

  const handleClick = async () => {
    const newIsLiked = !isLiked;

    setIsLiked(newIsLiked);

    await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        isLiked: newIsLiked,
      }),
    });
  };

  return <Liked aria-label="Нравится" isLiked={isLiked} onClick={handleClick} />;
}
