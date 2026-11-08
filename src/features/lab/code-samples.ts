export const queryCode = [
  {
    label: "Lazy Loading",
    language: "java",
    code: `@Transactional(readOnly = true)
public List<AlbumResponse> findAll() {
    return albumRepository.findAll().stream()
        .map(album -> new AlbumResponse(
            album.getId(), album.getPhotos().size()))
        .toList(); // photos 접근 시 추가 SELECT 가능
}`,
  },
  {
    label: "Fetch Join",
    language: "java",
    code: `public interface AlbumRepository extends JpaRepository<Album, Long> {
    @Query("select distinct a from Album a left join fetch a.photos")
    List<Album> findAllWithPhotos();
}
// 단일 컬렉션 예제. 컬렉션 페이징과 여러 컬렉션 조인은 별도 검토.`,
  },
  {
    label: "Batch Fetch",
    language: "yaml",
    code: `spring:
  jpa:
    properties:
      hibernate:
        default_batch_fetch_size: 10
# 설명용 설정. 실제 크기는 IN 제한과 데이터 분포로 검증합니다.`,
  },
];
export const lockCode = [
  {
    label: "재고 실험 모델",
    language: "java",
    code: `@Transactional
public boolean reserve(Long id) {
    Stock stock = stockRepository.findByIdForUpdate(id).orElseThrow();
    if (stock.getQuantity() <= 0) return false;
    stock.decrease(); // 같은 트랜잭션의 dirty checking UPDATE
    return true;
}
// 락 없는 모델은 findById()로 읽은 절대값을 나중에 기록합니다.
// 실제 DB에서 원자 UPDATE나 버전 검사를 쓰면 결과가 달라집니다.`,
  },
  {
    label: "사진 한도 · Service",
    language: "java",
    code: `@Transactional
public void savePhoto(Long albumId, PhotoInput input) {
    Album album = albumRepository.findByIdForUpdate(albumId)
        .orElseThrow(AlbumNotFoundException::new);
    if (photoRepository.countByAlbumId(albumId) >= 20) {
        throw new PhotoLimitExceededException(); // RuntimeException
    }
    photoRepository.save(Photo.of(album, input));
}
// 서비스 프록시를 통해 호출. 모든 사진 저장 경로가 같은 행을 잠급니다.
// S3/외부 API 호출을 잠금을 잡은 DB 트랜잭션에 포함하지 마세요.`,
  },
  {
    label: "사진 한도 · Repository",
    language: "java",
    code: `public interface AlbumRepository extends JpaRepository<Album, Long> {
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select a from Album a where a.id = :id")
    Optional<Album> findByIdForUpdate(@Param("id") Long id);
}
// PostgreSQL의 SELECT ... FOR UPDATE에 해당하는 잠금 의도.
// 실제 SQL은 Hibernate dialect/버전에 따라 확인합니다.`,
  },
];
export const mvcCode = [
  {
    label: "Controller",
    language: "java",
    code: `@RestController
@RequestMapping("/api/albums")
@RequiredArgsConstructor
public class AlbumController {
    private final AlbumService albumService;

    @GetMapping("/{id}")
    public AlbumResponse find(@PathVariable Long id) {
        return albumService.findById(id);
    }
}`,
  },
  {
    label: "Service",
    language: "java",
    code: `@Service
@RequiredArgsConstructor
public class AlbumService {
    private final AlbumRepository albumRepository;

    @Transactional(readOnly = true)
    public AlbumResponse findById(Long id) {
        Album album = albumRepository.findById(id)
            .orElseThrow(AlbumNotFoundException::new);
        return AlbumResponse.from(album);
    }
}`,
  },
  {
    label: "Repository",
    language: "java",
    code: `public interface AlbumRepository extends JpaRepository<Album, Long> {
    // Spring Data JPA가 findById 등 구현체를 제공합니다.
}

public record AlbumResponse(Long id, String title) {
    public static AlbumResponse from(Album album) {
        return new AlbumResponse(album.getId(), album.getTitle());
    }
}
// Album/예외 클래스/import는 생략한 구조 설명용 예제입니다.`,
  },
];
