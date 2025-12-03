import React from 'react';
import type { PropsWithChildren } from 'react';
import Root from '@theme-original/Root';
import RAGChatbot from '@site/src/components/RAGChatbot';

export default function RootWrapper(props: PropsWithChildren): JSX.Element {
  return (
    <>
      <Root {...props} />
      <RAGChatbot />
    </>
  );
}
