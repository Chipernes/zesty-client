import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AddIcon from '@mui/icons-material/Add';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import RemoveIcon from '@mui/icons-material/Remove';
import ScaleIcon from '@mui/icons-material/Scale';
import {
  Box,
  Typography,
  IconButton,
  Chip,
} from '@mui/material';
import { useState } from 'react';
import { useLikeDish } from '../../basics/graphql/queries/dishes';
import { useCart } from '../../contexts/CartContext';
import { Dish, DishStatus } from '../../generated/zesty.types';
import DishDetailsDialog from './DishDetailsDialog';

type DishCardProps = {
  dish: Dish;
};

const DishCard = ({ dish }: DishCardProps) => {
  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();
  const [likeDish] = useLikeDish();
  const [localLikes, setLocalLikes] = useState(dish.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const isAvailable = dish.status === DishStatus.AVAILABLE
    || dish.status === DishStatus.SPECIAL
    || dish.status === DishStatus.SEASONAL;
  const inCart = isInCart(dish._id);
  const quantity = getItemQuantity(dish._id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(dish, 1);
  };

  const handleUpdateQuantity = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    updateQuantity(dish._id, quantity + delta);
  };

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isLiked) {
      setLocalLikes((prev) => Math.max(0, (prev || 0) - 1));
      setIsLiked(false);
    } else {
      try {
        const result = await likeDish({ variables: { id: dish._id } });
        if (result.data?.likeDish) {
          setLocalLikes(result.data.likeDish.likes);
          setIsLiked(true);
        }
      } catch (error) { /* empty */ }
    }
  };

  return (
    <>
      <Box
        onClick={ () => setDialogOpen(true) }
        sx={
          {
            display: 'flex',
            gap: 2.5,
            py: 2.5,
            px: 2,
            cursor: 'pointer',
            transition: 'background-color 0.2s ease',
            opacity: isAvailable ? 1 : 0.5,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
            },
          }
        }
      >
        <Box sx={ { flex: 1, minWidth: 0 } }>
          <Box sx={ { display: 'flex', alignItems: 'flex-start', gap: 1, mb: 0.5 } }>
            <Typography
              sx={
                {
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '1.05rem',
                  lineHeight: 1.3,
                }
              }
            >
              { dish.title }
            </Typography>
            {
              dish.status === DishStatus.SPECIAL && (
                <Chip
                  label="Новинка"
                  size="small"
                  sx={
                    {
                      backgroundColor: '#ff701b',
                      color: '#fff',
                      fontSize: '0.65rem',
                      height: 18,
                      '& .MuiChip-label': { px: 1 },
                    }
                  }
                />
              )
            }
          </Box>

          <Typography
            sx={
              {
                color: '#ff701b',
                fontWeight: 700,
                fontSize: '1.05rem',
                mb: 1,
              }
            }
          >
            { (dish.price ?? 0).toFixed(0) } ₴
          </Typography>

          <Typography
            sx={
              {
                color: '#999',
                fontSize: '0.9rem',
                mb: 1.5,
                lineHeight: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }
            }
          >
            { dish.description }
          </Typography>

          <Box sx={ { display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' } }>
            {
              dish.weight && (
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 0.5 } }>
                  <ScaleIcon sx={ { fontSize: 14, color: '#666' } } />
                  <Typography sx={ { color: '#666', fontSize: '0.8rem' } }>
                    { dish.weight }г
                  </Typography>
                </Box>
              )
            }

            {
              dish.calories && (
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 0.5 } }>
                  <LocalFireDepartmentIcon sx={ { fontSize: 14, color: '#666' } } />
                  <Typography sx={ { color: '#666', fontSize: '0.8rem' } }>
                    { dish.calories } ккал
                  </Typography>
                </Box>
              )
            }

            {
              dish.preparationTime && (
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 0.5 } }>
                  <AccessTimeIcon sx={ { fontSize: 14, color: '#666' } } />
                  <Typography sx={ { color: '#666', fontSize: '0.8rem' } }>
                    { dish.preparationTime } хв
                  </Typography>
                </Box>
              )
            }

            <Box
              onClick={ handleLike }
              sx={
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  '&:hover': {
                    '& .heart-icon': {
                      color: '#ff701b',
                    },
                  },
                }
              }
            >
              {
                isLiked ? (
                  <FavoriteIcon className="heart-icon" sx={ { fontSize: 16, color: '#ff701b' } } />
                ) : (
                  <FavoriteBorderIcon className="heart-icon" sx={ { fontSize: 16, color: '#888' } } />
                )
              }
              <Typography sx={ { color: isLiked ? '#ff701b' : '#888', fontSize: '0.8rem' } }>
                { localLikes }
              </Typography>
            </Box>

            {
              isAvailable && (
                inCart ? (
                  <Box
                    sx={
                      {
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: '#2a2a2a',
                        borderRadius: '20px',
                        border: '1px solid #444',
                      }
                    }
                    onClick={ (e) => e.stopPropagation() }
                  >
                    <IconButton
                      size="small"
                      onClick={ (e) => handleUpdateQuantity(e, -1) }
                      sx={ { color: '#fff', p: 0.5 } }
                    >
                      <RemoveIcon sx={ { fontSize: 16 } } />
                    </IconButton>
                    <Typography
                      sx={ { px: 1.5, color: '#fff', fontWeight: 600, fontSize: '0.85rem', minWidth: 20, textAlign: 'center' } }
                    >
                      { quantity }
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={ (e) => handleUpdateQuantity(e, 1) }
                      sx={ { color: '#fff', p: 0.5 } }
                    >
                      <AddIcon sx={ { fontSize: 16 } } />
                    </IconButton>
                  </Box>
                ) : (
                  <Box
                    onClick={ handleAddToCart }
                    sx={
                      {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 0.75,
                        backgroundColor: '#ff701b',
                        borderRadius: '20px',
                        px: 1.5,
                        py: 0.5,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          backgroundColor: '#e56516',
                        },
                      }
                    }
                  >
                    <AddIcon sx={ { fontSize: 16, color: '#fff' } } />
                    <Typography sx={ { color: '#fff', fontSize: '0.8rem', fontWeight: 600 } }>
                    Додати
                    </Typography>
                  </Box>
                )
              )
            }
          </Box>
        </Box>

        <Box
          sx={
            {
              width: 140,
              height: 105,
              flexShrink: 0,
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: '#3a3a3a',
            }
          }
        >
          <Box
            component="img"
            src={ dish.photo || 'https://via.placeholder.com/140x105?text=Dish' }
            alt={ dish.title }
            sx={
              {
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }
            }
            onError={
              (e: React.SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.src = 'https://via.placeholder.com/140x105?text=Dish';
              }
            }
          />
        </Box>
      </Box>
      <DishDetailsDialog
        dish={ dish }
        open={ dialogOpen }
        onClose={ () => setDialogOpen(false) }
      />
    </>
  );
};

export default DishCard;
