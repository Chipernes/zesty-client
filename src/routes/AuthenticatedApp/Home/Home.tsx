import { Box } from '@mui/material';
import useGetAllDishes from 'basics/graphql/queries/getAllDishes.ts';

const Home = () => {
  const { data: hello } = useGetAllDishes();
  // eslint-disable-next-line
  console.log(hello);

  return (
    <>
      <Box>
        THIS IS HOME PAGE
      </Box>
    </>
  );
};

export default Home;
